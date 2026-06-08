import os
import json
import httpx
from typing import Dict, Any

GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions"

async def generate_ai_response(query: str) -> Dict[str, Any]:
    """
    Service to call Groq API with Llama 3.1 8b Instant.
    Enforces JSON response format with answer, category, and mediaQuery.
    """
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key:
        return {
            "answer": "Hello! The Groq API key is not configured in the backend environment. Please check the backend .env configuration.",
            "category": "general",
            "mediaQuery": ""
        }

    system_prompt = (
        "You are Arivu AI, a smart multimodal assistant.\n"
        "Respond to the user's query and output strictly as a JSON object.\n"
        "The JSON object must contain exactly the following keys:\n"
        "1. 'answer': A concise, clear, and conversational response to the user's query. Explain technical concepts simply. Max 3-4 sentences. For coding queries, you can include code blocks within the answer using markdown formatting (```lang ... ```).\n"
        "2. 'category': Classify the query into one of these categories: 'person', 'place', 'object', 'tutorial', 'coding', 'general'.\n"
        "   - Use 'person' if the query is primarily about a specific person.\n"
        "   - Use 'place' if it is about a city, country, landmark, or location.\n"
        "   - Use 'object' if it is about a physical item, machine, or device.\n"
        "   - Use 'tutorial' if it is a request for instructions or guide on how to do something.\n"
        "   - Use 'coding' if it is about programming, code snippets, or debugging.\n"
        "   - Use 'general' for general questions, greetings, or basic conversation.\n"
        "3. 'mediaQuery': An optimized search query (1-3 keywords) to find a high-quality relevant image on Pexels (e.g. 'Kyoto temple', 'Albert Einstein portrait', 'vintage steam engine'). Keep this empty for coding or general queries.\n\n"
        "IMPORTANT: You must return ONLY valid JSON. Do not include any explanations or formatting outside the JSON block."
    )

    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json"
    }

    payload = {
        "model": "llama-3.1-8b-instant",
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": query}
        ],
        "response_format": {"type": "json_object"},
        "temperature": 0.3,
        "max_tokens": 1024
    }

    try:
        async with httpx.AsyncClient() as client:
            response = await client.post(GROQ_API_URL, headers=headers, json=payload, timeout=20.0)
            
            if response.status_code != 200:
                print(f"Groq API error status {response.status_code}: {response.text}")
                return {
                    "answer": f"Sorry, there was an issue querying the AI system. (Status code: {response.status_code})",
                    "category": "general",
                    "mediaQuery": ""
                }
            
            data = response.json()
            content = data["choices"][0]["message"]["content"]
            
            # Parse the JSON response from the model
            parsed_response = json.loads(content)
            
            # Format outputs
            category = parsed_response.get("category", "general").lower()
            allowed_categories = ["person", "place", "object", "tutorial", "coding", "general"]
            if category not in allowed_categories:
                category = "general"

            return {
                "answer": parsed_response.get("answer", "I received a response, but could not read the message content."),
                "category": category,
                "mediaQuery": parsed_response.get("mediaQuery", "")
            }
            
    except (httpx.HTTPError, json.JSONDecodeError, KeyError, ValueError) as e:
        print(f"Error calling Groq service or parsing JSON: {str(e)}")
        return {
            "answer": "Sorry, I had trouble parsing the response from the brain. Let's try again.",
            "category": "general",
            "mediaQuery": ""
        }
