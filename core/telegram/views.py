# core/telegram/views.py
from django.conf import settings
import requests
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_to_telegram(request):
    bot_token = getattr(settings, "TELEGRAM_BOT_TOKEN", None)
    chat_id = getattr(settings, "TELEGRAM_CHAT_ID", None)

    if not bot_token or not chat_id:
        return Response(
            {"error": "Telegram bot token or chat ID not configured in settings"},
            status=500,
        )

    # Получаем имя из тела запроса или из авторизованного пользователя
    username = request.data.get("username", request.user.username)
    message_text = request.data.get("message", "").strip() or "Просто нажал кнопку"
    full_message = f"{username} говорит:\n\n{message_text}"

    url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
    payload = {"chat_id": chat_id, "text": full_message, "parse_mode": "HTML"}

    try:
        response = requests.post(url, json=payload, timeout=10)
        if response.ok:
            return Response({"success": True})
        else:
            return Response(
                {"error": f"Telegram API error: {response.status_code}"}, status=500
            )
    except Exception as e:
        return Response({"error": f"Connection error: {str(e)}"}, status=500)
