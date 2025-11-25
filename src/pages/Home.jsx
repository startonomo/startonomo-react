import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "../styles/pages/Home.css"; 
import logo from "../assets/logo.png"; 

function Home() {
  const navigate = useNavigate();
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Estado para o novo post
  const [newPostText, setNewPostText] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // --- BUSCAR POSTS ---
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/post`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Accept": "application/json"
          },
        });

        if (response.ok) {
          const data = await response.json();
          // Formata os dados
          const formattedPosts = data.map(formatPostData);
          setPosts(formattedPosts);
        }
      } catch (error) {
        console.warn("Erro ao buscar posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // --- CRIAR NOVO POST ---
  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return; // Não envia vazio

    setIsPosting(true);
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/post`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: JSON.stringify({
          description: newPostText // O Laravel espera 'description'
        }),
      });

      if (response.ok) {
        const newPost = await response.json();
        
        // Formata o novo post igual aos outros
        const formattedNewPost = formatPostData(newPost);

        // Adiciona o novo post no TOPO da lista (sem recarregar a tela)
        setPosts([formattedNewPost, ...posts]);
        setNewPostText(""); // Limpa o campo
        alert("Post publicado com sucesso!");
      } else {
        alert("Erro ao publicar. Verifique se o backend foi atualizado.");
      }
    } catch (error) {
      console.error("Erro:", error);
      alert("Erro de conexão.");
    } finally {
      setIsPosting(false);
    }
  };

  // Função auxiliar para deixar os dados bonitos
  const formatPostData = (item) => {
    const nomeCompleto = item.user ? item.user.name.split(" ") : ["Você", ""];
    const dataPost = new Date(item.created_at).toLocaleDateString('pt-BR');
    return {
      id: item.id,
      nome: nomeCompleto[0],
      sobrenome: nomeCompleto[1] || "",
      tempo: dataPost,
      conteudo: item.description
    };
  };

  return (
    <div style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      
      {/* NAVBAR */}
      <nav className="navbar navbar-expand-lg navbar-custom container-fluid px-4">
        <div className="d-flex align-items-center w-100 justify-content-between">
          <div className="d-flex align-items-center">
            <img src={logo} alt="Logo" style={{ height: "40px", marginRight: "15px" }} />
            <div className="d-none d-md-flex ms-3">
              <a href="#" className="nav-link-custom">Início</a>
              <a href="#" className="nav-link-custom">Perfil</a>
              <a href="#" className="nav-link-custom">Categoria</a>
              <span onClick={handleLogout} className="nav-link-custom" style={{cursor: "pointer"}}>Sair</span>
            </div>
          </div>
          <div className="d-flex" style={{ width: "300px" }}>
            <div className="input-group">
              <input type="text" className="form-control search-input" placeholder="Perfis, Categoria..." />
              <button className="btn search-btn" type="button">🔍</button>
            </div>
          </div>
        </div>
      </nav>

      {/* BANNER */}
      <div className="hero-section container-fluid">
        <h1 className="fw-bold display-5">Bem-vindo(a) ao Startônomo</h1>
        <p className="fs-4">Contrate ou ofereça serviços conosco!</p>
      </div>

      <div className="container pb-5">
        
        {/* --- CAIXA DE CRIAR POST (NOVO) --- */}
        <div className="create-post-card shadow-sm mb-4">
          <h5 style={{ color: "var(--primary-orange)", fontWeight: "bold" }}>Criar Publicação</h5>
          <textarea 
            className="form-control mt-2 mb-3" 
            rows="3" 
            placeholder="No que você está pensando? Ofereça um serviço..."
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            style={{ resize: "none", backgroundColor: "#f9f9f9", border: "1px solid #eee" }}
          ></textarea>
          <div className="d-flex justify-content-end">
            <button 
              className="btn btn-primary btn-publish" 
              onClick={handleCreatePost}
              disabled={isPosting}
            >
              {isPosting ? "Publicando..." : "Publicar"}
            </button>
          </div>
        </div>

        {/* FEED DE POSTS */}
        {loading ? (
          <p className="text-center mt-5">Carregando posts...</p>
        ) : (
          posts.map((post) => (
            <div key={post.id} className="post-card shadow-sm">
              <div className="d-flex justify-content-between align-items-start">
                <div className="d-flex align-items-center">
                  <div className="avatar-circle"></div>
                  <span className="user-name ms-3">{post.nome} {post.sobrenome}</span>
                </div>
                <span className="post-time">{post.tempo}</span>
              </div>
              
              <div className="post-body mt-3 mb-3">
                <p style={{ color: "#333", whiteSpace: "pre-line" }}>{post.conteudo}</p>
              </div>

              <div className="post-actions">
                <button className="action-btn" title="Gostei">👍</button>
                <button className="action-btn" title="Não Gostei">👎</button>
                <button className="action-btn" title="Comentar">💬</button>
              </div>
            </div>
          ))
        )}
        <footer className="text-center text-muted mt-5 small">Developed by 3rd AMS</footer>
      </div>
    </div>
  );
}

export default Home;