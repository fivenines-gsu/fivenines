FROM python:3.12-slim
WORKDIR /app
COPY udp_stress.py .
ENTRYPOINT ["python", "udp_stress.py", "--host", "gameserver"]
