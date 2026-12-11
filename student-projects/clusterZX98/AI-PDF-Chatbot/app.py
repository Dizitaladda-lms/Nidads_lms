import os
import streamlit as st

from src.pdf_loader import load_pdf
from src.text_splitter import split_documents
from src.embeddings import get_embedding_model
from src.vector_store import create_vector_store
from src.retriever import get_retriever
from src.chatbot import get_llm


# --------------------------------------------------
# PAGE CONFIG
# --------------------------------------------------

st.set_page_config(
    page_title="AI PDF Chatbot",
    page_icon="🤖",
    layout="wide"
)

st.title("🤖 AI PDF Chatbot")
st.markdown("Upload a PDF and ask questions about its content.")


# --------------------------------------------------
# SESSION STATE
# --------------------------------------------------

if "messages" not in st.session_state:
    st.session_state.messages = []

if "retriever" not in st.session_state:
    st.session_state.retriever = None

if "pdf_processed" not in st.session_state:
    st.session_state.pdf_processed = False


# --------------------------------------------------
# SIDEBAR
# --------------------------------------------------

with st.sidebar:

    st.header("📄 Upload PDF")

    uploaded_pdf = st.file_uploader(
        "Choose a PDF file",
        type=["pdf"]
    )

    if uploaded_pdf is not None:

        save_path = os.path.join(
            "data",
            "uploaded_pdfs",
            uploaded_pdf.name
        )

        os.makedirs(
            "data/uploaded_pdfs",
            exist_ok=True
        )

        with open(save_path, "wb") as f:
            f.write(uploaded_pdf.getbuffer())

        if st.button("Process PDF"):

            with st.spinner("Processing PDF..."):

                # Load PDF
                documents = load_pdf(save_path)

                # Split into chunks
                chunks = split_documents(documents)

                # Embeddings
                embeddings = get_embedding_model()

                # Create Vector DB
                vectordb = create_vector_store(
                    chunks,
                    embeddings
                )

                # Create Retriever
                retriever = get_retriever(vectordb)

                st.session_state.retriever = retriever
                st.session_state.pdf_processed = True

            st.success("PDF Processed Successfully ✅")


# --------------------------------------------------
# DISPLAY CHAT HISTORY
# --------------------------------------------------

for msg in st.session_state.messages:

    with st.chat_message(msg["role"]):
        st.write(msg["content"])


# --------------------------------------------------
# CHAT INPUT
# --------------------------------------------------

query = st.chat_input(
    "Ask a question about your PDF..."
)


# --------------------------------------------------
# PROCESS USER QUESTION
# --------------------------------------------------

if query:

    if not st.session_state.pdf_processed:

        st.warning(
            "Please upload and process a PDF first."
        )

    else:

        # Show User Message
        st.session_state.messages.append(
            {
                "role": "user",
                "content": query
            }
        )

        with st.chat_message("user"):
            st.write(query)

        try:

            retriever = st.session_state.retriever

            # Retrieve Relevant Documents
            
            docs = retriever.invoke(query)

            context = "\n\n".join(
                [doc.page_content for doc in docs]
            )

            # Prompt
            
            prompt = f"""
            You are a helpful AI assistant.
            Use ONLY the information contained in the Context below.
            If the answer is not present in the context, reply exactly:

            "I couldn't find this information in the uploaded PDF."

            Context:
            {context}

            Question:
            {query}

            Answer:
            """




            # LLM
            llm = get_llm()

            response = llm.invoke(prompt)

            answer = response.content

            # Store Assistant Response
            st.session_state.messages.append(
                {
                    "role": "assistant",
                    "content": answer
                }
            )

            with st.chat_message("assistant"):
                st.write(answer)

        except Exception as e:

            st.error(
                f"Error: {str(e)}"
            )