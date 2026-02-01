import cv2
import mediapipe as mp
import asyncio
import websockets
import json
import math
import threading
import time

# ---------------- MediaPipe Setup ----------------
mp_hands = mp.solutions.hands
hands = mp_hands.Hands(
    max_num_hands=1,
    min_detection_confidence=0.7,
    min_tracking_confidence=0.7
)

# ---------------- Camera Setup ----------------
cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)
print("Camera opened:", cap.isOpened())

state = {
    "x": None,
    "y": None,
    "click": False
}

running = True

# ---------------- Camera Thread ----------------
def camera_loop():
    global state, running

    cv2.namedWindow("Gesture Camera", cv2.WINDOW_NORMAL)

    while running:
        ret, frame = cap.read()
        if not ret:
            time.sleep(0.01)
            continue

        frame = cv2.flip(frame, 1)
        rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        result = hands.process(rgb)

        state = {"x": None, "y": None, "click": False}

        if result.multi_hand_landmarks:
            lm = result.multi_hand_landmarks[0].landmark

            ix, iy = lm[8].x, lm[8].y
            tx, ty = lm[4].x, lm[4].y

            state["x"] = ix
            state["y"] = iy
            state["click"] = math.hypot(ix - tx, iy - ty) < 0.05

        cv2.imshow("Gesture Camera", frame)

        if cv2.waitKey(1) & 0xFF == 27:
            running = False
            break

    cap.release()
    cv2.destroyAllWindows()
    print("Camera stopped")

# ---------------- WebSocket Server ----------------
async def handler(websocket):
    print("✅ Frontend connected")
    while running:
        await websocket.send(json.dumps(state))
        await asyncio.sleep(0.03)

async def main():
    async with websockets.serve(handler, "0.0.0.0", 8765):
        print("✅ Gesture backend running at ws://localhost:8765")
        await asyncio.Future()

# ---------------- Start Everything ----------------
threading.Thread(target=camera_loop, daemon=True).start()
asyncio.run(main())
