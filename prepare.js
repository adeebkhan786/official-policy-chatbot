import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
// import { TextLoader } from "langchain/document_loaders/fs/text";
// import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";   

export async function indexTheDoument(filePath) {
    const loader = new PDFLoader(filePath, {splitPages: false});
    const doc = await loader.load();
    console.log(doc);
}