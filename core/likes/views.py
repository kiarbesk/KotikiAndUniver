from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from .models import Like


@api_view(["POST"])
def toggle_like(request):
    page = request.data.get("page", "index")
    action = request.data.get("action")
    if action not in ["like", "dislike"]:
        return Response({"error": "Invalid action"}, status=400)

    like_obj, created = Like.objects.get_or_create(
        user=request.user, page=page, defaults={"is_like": action == "like"}
    )
    if not created:
        like_obj.is_like = action == "like"
        like_obj.save()

    likes = Like.objects.filter(page=page, is_like=True).count()
    dislikes = Like.objects.filter(page=page, is_like=False).count()
    return Response({"likes": likes, "dislikes": dislikes})


@api_view(["GET"])
def get_user_vote(request):
    page = request.GET.get("page", "index")
    try:
        like = Like.objects.get(user=request.user, page=page)
        return Response({"user_voted": True, "is_like": like.is_like})
    except Like.DoesNotExist:
        return Response({"user_voted": False, "is_like": None})


@api_view(["GET"])
@permission_classes([AllowAny])  # ← Теперь на верхнем уровне
def get_likes(request):
    page = request.GET.get("page", "index")
    likes = Like.objects.filter(page=page, is_like=True).count()
    dislikes = Like.objects.filter(page=page, is_like=False).count()
    return Response({"likes": likes, "dislikes": dislikes})
