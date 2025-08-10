
"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import QuillEditor from "./QuillEditor";

type ArticleType = {
    id?: number;
    title: string;
    content: string;
    createdAt?: string | null;
    updatedAt?: string | null;
};

type ArticlesTabProps = {
    token: string | null;
};

export default function ArticlesTab({ token }: ArticlesTabProps) {
    const [articles, setArticles] = useState<ArticleType[]>([]);
    const [newArticle, setNewArticle] = useState<ArticleType>({ title: "", content: "" });
    const [editingArticle, setEditingArticle] = useState<ArticleType | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState<boolean>(true);

    // Load articles
    useEffect(() => {
        if (!token) {
            setError("Please login to your account first.");
            setLoading(false);
            return;
        }
        const source = axios.CancelToken.source();
        (async () => {
            try {
                setError(null);
                const res = await axios.get("http://localhost:9090/api/articles", {
                    headers: { Authorization: `Bearer ${token}` },
                    cancelToken: source.token,
                });
                const data = Array.isArray(res.data)
                    ? res.data
                    : res.data.content ?? res.data.data ?? [];
                setArticles(data);
            } catch (err: any) {
                if (!axios.isCancel(err)) {
                    setError(
                        err.response
                            ? `Error ${err.response.status}: ${err.response.data?.message ?? err.response.statusText}`
                            : "Network error while loading articles."
                    );
                }
            } finally {
                setLoading(false);
            }
        })();
        return () => {
            source.cancel();
        };
    }, [token]);

    // Create
    const handleCreateArticle = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) return setError("Please login first.");
        try {
            const res = await axios.post("http://localhost:9090/api/articles", newArticle, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setArticles((prev) => [...prev, res.data]);
            setNewArticle({ title: "", content: "" });
            setError(null);
        } catch (err: any) {
            setError(err.response ? `${err.response.status}: ${err.response.data?.message ?? err.response.statusText}` : "Create failed");
        }
    };

    // Update
    const handleUpdateArticle = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token || !editingArticle?.id) return;
        try {
            const res = await axios.put(
                `http://localhost:9090/api/articles/${editingArticle.id}`,
                editingArticle,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setArticles((prev) =>
                prev.map((a) => (a.id === editingArticle.id ? res.data : a))
            );
            setEditingArticle(null);
            setNewArticle({ title: "", content: "" });
        } catch (err: any) {
            setError(err.response ? `${err.response.status}: ${err.response.data?.message ?? err.response.statusText}` : "Update failed");
        }
    };

    // Delete
    const handleDeleteArticle = async (id: number) => {
        if (!token) return;
        if (!confirm("Are you sure you want to delete this article?")) return;
        try {
            await axios.delete(`http://localhost:9090/api/articles/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setArticles((prev) => prev.filter((a) => a.id !== id));
        } catch (err: any) {
            setError(err.response ? `${err.response.status}: ${err.response.data?.message ?? err.response.statusText}` : "Delete failed");
        }
    };

    return (
        <div>
            <h2 className="mb-3">Manage Articles</h2>

            {error && <div className="alert alert-danger">{error}</div>}
            {loading && <div>Loading articles...</div>}

            {/* Form always visible */}
            {!loading && (
                <form onSubmit={editingArticle ? handleUpdateArticle : handleCreateArticle} className="mb-4">
                    <input
                        type="text"
                        className="form-control mb-2"
                        placeholder="Article title"
                        value={editingArticle ? editingArticle.title : newArticle.title}
                        onChange={(e) =>
                            editingArticle
                                ? setEditingArticle({ ...editingArticle, title: e.target.value })
                                : setNewArticle({ ...newArticle, title: e.target.value })
                        }
                        required
                    />
                    <QuillEditor
                        value={editingArticle ? editingArticle.content : newArticle.content}
                        onChange={(content) =>
                            editingArticle
                                ? setEditingArticle({ ...editingArticle, content })
                                : setNewArticle({ ...newArticle, content })
                        }
                    />
                    <button type="submit" className="btn btn-primary mt-2">
                        {editingArticle ? "Update Article" : "Create Article"}
                    </button>
                    {editingArticle && (
                        <button
                            type="button"
                            className="btn btn-secondary mt-2 ms-2"
                            onClick={() => {
                                setEditingArticle(null);
                                setNewArticle({ title: "", content: "" });
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            )}

            {/* Article list */}
            {!loading && (
                <div>
                    {articles.length === 0 ? (
                        <p>No articles found.</p>
                    ) : (
                        articles.map((article) => (
                            <div key={article.id ?? `tmp-${Math.random()}`} className="border p-3 mb-3 rounded">
                                <h3>{article.title}</h3>
                                <div dangerouslySetInnerHTML={{ __html: article.content ?? "" }} />
                                <small>
                                    Created:{" "}
                                    {article.createdAt
                                        ? new Date(article.createdAt).toLocaleString("en-US")
                                        : "-"}
                                </small>
                                <div className="mt-2">
                                    <button
                                        className="btn btn-warning btn-sm me-2"
                                        onClick={() => setEditingArticle(article)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => handleDeleteArticle(article.id!)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}
        </div>
    );
}
