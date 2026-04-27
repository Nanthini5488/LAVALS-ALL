from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from .models import Product
from .serializers import ProductSerializer


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_product(request):
    serializer = ProductSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(user=request.user)
        return Response(serializer.data, status=201)
    return Response(serializer.errors, status=400)



@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)



@api_view(['PUT'])
@permission_classes([IsAuthenticated])
def update_product(request, id):
    try:
        product = Product.objects.get(id=id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    
    if product.user != request.user:
        return Response({"error": "Not allowed"}, status=403)

    serializer = ProductSerializer(product, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors, status=400)



@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_product(request, id):
    try:
        product = Product.objects.get(id=id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    if product.user != request.user:
        return Response({"error": "Not allowed"}, status=403)

    product.delete()
    return Response({"message": "Deleted successfully"}, status=200)
    return Response(serializer.data)
    return Response(serializer.errors)
@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def delete_product(request, id):
    product = Product.objects.get(id=id)

    if product.user != request.user:
        return Response({"error": "Not allowed"})

    product.delete()
    return Response({"message": "Deleted"})