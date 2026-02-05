from fastapi import FastAPI
from typing import List, Literal
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

list = ["http://localhost:5174",
        "http://localhost:5173",
        "https://localhost:5000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str


class ChatRequest(BaseModel):
    message: str
    conversation_history: List[ChatMessage]

model_name = "facebook/blenderbot-400M-distill"
tokenizer = AutoTokenizer.from_pretrained(model_name)
model = AutoModelForSeq2SeqLM.from_pretrained(model_name)

@app.get("/")
def read_root():
    return {"Hello":"World"}

@app.get("/home")
def read_home():
    return {
        "message": "hello from home"
    }


@app.post("/chat")
def query_model(req: ChatRequest):

    MAX_HISTORY = 6
    history = req.conversation_history[-MAX_HISTORY:]
    conversation = ""
    for msg in history:
        if msg.role == "user":
            conversation += f"User: {msg.content}\n"
        else:
            conversation += f"Assistant: {msg.content}\n"

    conversation += f"User: {req.message}\nAssistant:"
    #print(conversation, flush=True)
    inputs = tokenizer(
        conversation,
        return_tensors="pt",
        truncation=True,
        max_length=1024
    )

    outputs = model.generate(
        **inputs,
        max_new_tokens=150,
        do_sample=True,
        temperature=0.5,
        top_p=0.9
    )
    response = tokenizer.decode(outputs[0], skip_special_tokens=True)
    return {"response": response}
