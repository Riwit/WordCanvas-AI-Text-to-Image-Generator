import { prevUser } from "./context/UserContext";

const HUGGING_FACE_API_KEY = import.meta.env.VITE_HUGGING_FACE_API_KEY;
const HUGGING_FACE_MODEL_URL = "https://api-inference.huggingface.co/models/black-forest-labs/FLUX.1-dev";

export async function query() {
	if (!HUGGING_FACE_API_KEY) {
		throw new Error(
			"Missing Hugging Face API key. Set VITE_HUGGING_FACE_API_KEY in your .env file."
		);
	}

	if (!prevUser || !prevUser.prompt || typeof prevUser.prompt !== "string") {
		throw new Error("Invalid prompt. Please provide text for image generation.");
	}

	const response = await fetch(HUGGING_FACE_MODEL_URL, {
		headers: {
			Authorization: `Bearer ${HUGGING_FACE_API_KEY}`,
			"Content-Type": "application/json",
		},
		method: "POST",
		body: JSON.stringify({ inputs: prevUser.prompt }),
	});

	if (!response.ok) {
		const errorText = await response.text();
		throw new Error(`Hugging Face API request failed: ${errorText}`);
	}

	const result = await response.blob();
	return result;
}
