import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "../styles/pages/Home.css"; 
import logoImg from "../assets/logo1.png"; 
import headerImg from "../assets/header.png";

function Home() {
  const navigate = useNavigate();
  
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [newPostText, setNewPostText] = useState("");
  const [isPosting, setIsPosting] = useState(false);

  const [activePostId, setActivePostId] = useState(null);
  const [commentsMap, setCommentsMap] = useState({}); 
  const [newCommentText, setNewCommentText] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/post`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        const data = await response.json();
        setPosts(data);
      }
    } catch (error) {
      console.warn("Erro ao buscar posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePost = async () => {
    if (!newPostText.trim()) return;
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
        body: JSON.stringify({ description: newPostText }),
      });

      if (response.ok) {
        const newPost = await response.json();
        newPost.likes_count = 0;
        newPost.comments_count = 0;
        setPosts([newPost, ...posts]);
        setNewPostText("");
      } else {
        alert("Erro ao publicar post.");
      }
    } catch (error) {
      console.error("Erro:", error);
    } finally {
      setIsPosting(false);
    }
  };

  const handleLike = async (postId) => {
    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/likes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: JSON.stringify({ post_id: postId }),
      });

      if (response.ok) {
        const data = await response.json();
        setPosts(posts.map(p => {
          if (p.id === postId) {
            const novoCount = data.status === 1 ? p.likes_count + 1 : Math.max(0, p.likes_count - 1);
            return { ...p, likes_count: novoCount };
          }
          return p;
        }));
      }
    } catch (error) {
      console.error("Erro no like", error);
    }
  };

  const toggleComments = async (postId) => {
    if (activePostId === postId) {
      setActivePostId(null);
      return;
    }
    setActivePostId(postId);
    if (commentsMap[postId]) return;

    const token = localStorage.getItem("token");
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/comments?post_id=${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setCommentsMap(prev => ({ ...prev, [postId]: data }));
      }
    } catch (error) {
      console.error("Erro ao buscar comentários", error);
    }
  };

  const sendComment = async (postId) => {
    if (!newCommentText.trim()) return;
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/comments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
          "Accept": "application/json"
        },
        body: JSON.stringify({ post_id: postId, description: newCommentText }),
      });

      if (response.ok) {
        const newComment = await response.json();
        setCommentsMap(prev => ({
          ...prev,
          [postId]: [...(prev[postId] || []), newComment]
        }));
        setPosts(posts.map(p => p.id === postId ? { ...p, comments_count: p.comments_count + 1 } : p));
        setNewCommentText("");
      }
    } catch (error) {
      alert("Erro ao enviar comentário.");
    }
  };

  const getFormatData = (post) => {
    const nome = post.user ? post.user.name : "Usuário";
    const dataObj = new Date(post.created_at);
    const data = isNaN(dataObj.getTime()) ? "Agora" : dataObj.toLocaleDateString('pt-BR');
    return { nome, data };
  };

  return (
    <div style={{ backgroundColor: "#fff", minHeight: "100vh" }}>
      
      <nav className="navbar navbar-expand-lg navbar-custom container-fluid px-4">
        <div className="d-flex align-items-center w-100 justify-content-between">
          
          <div className="d-flex align-items-center">
            <img src={logoImg} alt="Logo" style={{ height: "50px", marginRight: "20px" }} />
            
            <div className="d-none d-md-flex">
              <span className="nav-link-custom">Início</span>
              <span className="nav-link-custom">Perfil</span>
              <span className="nav-link-custom">Categoria</span>
              <span onClick={handleLogout} className="nav-link-custom" style={{cursor: "pointer"}}>Sair</span>
            </div>
          </div>
          
          <div className="d-flex" style={{ width: "350px" }}>
            <div className="input-group">
              <input type="text" className="form-control search-input" placeholder="Perfis, Categoria..." />
              <button className="btn search-btn" type="button">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="hero-section container-fluid" style={{ backgroundImage: `url(${headerImg})` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Bem-vindo(a) ao Startônomo</h1>
          <p className="hero-subtitle">Contrate ou ofereça serviços conosco!</p>
        </div>
      </div>

      <div className="container pb-5">
        
        <div className="create-post-card shadow-sm mb-4">
          <h5 style={{ color: "var(--primary-orange)", fontWeight: "bold" }}>Criar Publicação</h5>
          <textarea 
            className="form-control mt-2 mb-3" rows="3" 
            placeholder="No que você está pensando? Ofereça um serviço..."
            value={newPostText}
            onChange={(e) => setNewPostText(e.target.value)}
            style={{ resize: "none", backgroundColor: "#f9f9f9", border: "1px solid #eee" }}
          ></textarea>
          <div className="text-end">
            <button className="btn btn-publish" onClick={handleCreatePost} disabled={isPosting}>
              {isPosting ? "Publicando..." : "Publicar"}
            </button>
          </div>
        </div>

        {loading ? <p className="text-center mt-5">Carregando posts...</p> : posts.map((post) => {
          const info = getFormatData(post);
          return (
            <div key={post.id} className="post-card shadow-sm">
              <div className="d-flex justify-content-between align-items-start">
                <div className="d-flex align-items-center">
                  <div className="avatar-circle"></div>
                  <span className="user-name ms-3">{info.nome}</span>
                </div>
                <span className="post-time">{info.data}</span>
              </div>
              
              <div className="post-body">
                <p style={{ color: "#333", whiteSpace: "pre-line" }}>{post.description}</p>
              </div>

              <div className="post-actions border-top pt-3 mt-2">
                <button className="action-btn" onClick={() => handleLike(post.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path></svg>
                  <small>{post.likes_count || 0}</small>
                </button>
                <button className="action-btn">
                   <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3zm7-13h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"></path></svg>
                </button>
                <button className="action-btn" onClick={() => toggleComments(post.id)}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                  <small>{post.comments_count || 0}</small>
                </button>
              </div>

              {activePostId === post.id && (
                <div className="comments-section">
                  <div className="comments-list mb-3" style={{maxHeight: "200px", overflowY: "auto"}}>
                    {commentsMap[post.id]?.length > 0 ? (
                      commentsMap[post.id].map(comment => (
                        <div key={comment.id} className="comment-item mb-2 border-bottom pb-2">
                          <strong style={{color: "#ff7f00"}}>{comment.user ? comment.user.name : "Usuário"}: </strong>
                          <span>{comment.description}</span>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted small">Nenhum comentário ainda.</p>
                    )}
                  </div>
                  <div className="input-group">
                    <input type="text" className="form-control" placeholder="Escreva um comentário..." value={newCommentText} onChange={(e) => setNewCommentText(e.target.value)} />
                    <button className="btn btn-primary" onClick={() => sendComment(post.id)}>Enviar</button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        <footer className="text-center text-muted mt-5 small">Developed by 3rd AMS</footer>
      </div>
    </div>
  );
}

export default Home;