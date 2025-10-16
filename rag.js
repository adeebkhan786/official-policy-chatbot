/**
 * Implementation of a simple chatbot using Node.js and the OpenAI API.
 * STAGE 1: Data injestion or Indexing
 * 1. Load the documents- pdf, text
 * 2. Split the documents into chunks
 * 3. Generate vector embeddings for each chunk
 * 4. Store the vector emeddings in a vector database (Pinecone, Weaviate, etc.)
 * 
 * STAGE 2: Querying using the chatbot
 * 1. Accept user query
 * 2. Generate vector embeddings for the query
 * 3. Search the vector database for similar chunks
 * 4. Use the similar chunks as context to generate a response using OpenAI's GPT model
 * 5. Return the response to the user
 * 6. (Optional) Store the chat history for future reference 
 * 7. (Optional) Implement feedback mechanism to improve responses
 * 8. (Optional) Add user authentication and authorization
 */

import { indexTheDoument } from "./prepare.js";

const filePath = "./cg-internal-docs.pdf";
indexTheDoument(filePath);

