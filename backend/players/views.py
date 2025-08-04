from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
import numpy as np
from .models import Player  
from .serializers import UserUpdateSerializer
from .serializers import UserSerializer
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    username = request.data.get('username')
    email = request.data.get('email')
    password = request.data.get('password')

    if User.objects.filter(username=username).exists():
        return Response({"error": "Username exists"}, status=400)

    user = User.objects.create_user(username=username, email=email, password=password)
    refresh = RefreshToken.for_user(user)

    return Response({
        "user": UserSerializer(user).data,
        "access_token": str(refresh.access_token),
        "refresh_token": str(refresh)
    })


from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken

@api_view(['POST'])
@permission_classes([AllowAny])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')
    
    user = authenticate(username=username, password=password)
    
    if user is None:
        return Response({"error": "Invalid credentials"}, status=400)

    refresh = RefreshToken.for_user(user)

    return Response({
        "user": UserSerializer(user).data,
        "access_token": str(refresh.access_token),
        "refresh_token": str(refresh)
    })


from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes



@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_players(request):
    players = Player.objects.all()
    serializer = PlayerSerializer(players, many=True)
    return Response(serializer.data)


import pandas as pd
import numpy as np
from rest_framework.views import APIView
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status
from .models import Player, UploadedFile
from .serializers import FileSerializer  # Assuming you have a FileSerializer for the uploaded file
from django.contrib.auth.models import User
from rest_framework.exceptions import PermissionDenied
from rest_framework.permissions import IsAuthenticated

class FileUploadView(APIView):
    parser_classes = (MultiPartParser, FormParser)

    def post(self, request, *args, **kwargs):
        file_serializer = FileSerializer(data=request.data)
        if file_serializer.is_valid():
            file_instance = file_serializer.save()

            # Read Excel file
            file_path = file_instance.file.path
            df = pd.read_excel(file_path)

            # Replace NaN with None (JSON compatible)
            df = df.replace({np.nan: None, np.inf: None, -np.inf: None})
           
            if not request.user.is_authenticated:
                raise PermissionDenied("You must be logged in to perform this action.")

            for _, row in df.iterrows():
                def parse_shot(val):
                    if isinstance(val, str) and '/' in val:
                        try:
                            made, attempted = val.strip().split('/')
                            return int(made), int(attempted)
                        except ValueError:
                            return 0, 0
                    return 0, 0


                three_made, three_att = parse_shot(row.get("3p"))
                two_made, two_att = parse_shot(row.get("2p"))
                ft_made, ft_att = parse_shot(row.get("F/T"))


                player = Player(
                    user=request.user,
                    opponent_team=row.get('ΟΝΟΜΑ ΑΝΤΙΠΑΛΗΣ ΟΜΑΔΑΣ '),
                    player_name=row.get('ΟΝΟΜΑ ΠΑΙΧΤΗ'),
                    points=row.get('Points'),
                    time=row.get('Time'),

                    three_pointers_made=three_made,
                    three_pointers_attempted=three_att,

                    two_pointers_made=two_made,
                    two_pointers_attempted=two_att,

                    ft_made=ft_made,
                    ft_attempted=ft_att,

                    defensive_rebounds=row.get('Reb Αμυντ.'),
                    offensive_rebounds=row.get('Reb Επιθ.'),
                    assists=row.get('As.'),
                    steals=row.get('St.'),
                    blocks=row.get('Bl.'),
                    turnovers=row.get('Τ.Ο.'),
                    fouls_committed=row.get('Foul Υπέρ'),
                    fouls_against=row.get('Foul Κατά'),
                    pir=row.get('PIR'),
                    location=row.get("ΕΔΡΑ")
                )
                player.save()

            return Response(data={'message': 'Player created successfully!'})

            return Response({
                "message": "File uploaded successfully",
                "data": df.to_dict()
            }, status=status.HTTP_201_CREATED)

        return Response(file_serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Player
from .serializers import PlayerSerializer

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_my_stats(request):
    user = request.user  # Get logged-in user
    players = Player.objects.filter(user=user)  # Filter only this user's data
    serializer = PlayerSerializer(players, many=True)
    return Response(serializer.data)

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Player

@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_player(request, pk):
    try:
        player = Player.objects.get(pk=pk, user=request.user)
        player.delete()
        return Response({"message": "Player deleted successfully!"}, status=status.HTTP_204_NO_CONTENT)
    except Player.DoesNotExist:
        return Response({"error": "Player not found."}, status=status.HTTP_404_NOT_FOUND)
    


from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status
from .models import Player
from .serializers import PlayerSerializer

@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_player(request, pk):
    try:
        player = Player.objects.get(pk=pk, user=request.user)
        serializer = PlayerSerializer(player, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response({"message": "Player updated successfully!"})
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    except Player.DoesNotExist:
        return Response({"error": "Player not found."}, status=status.HTTP_404_NOT_FOUND)