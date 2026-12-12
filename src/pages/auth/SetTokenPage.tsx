import {useEffect, useState} from "react";
import {useNavigate} from "react-router-dom";
import {HiArrowLeft, HiCheck, HiOutlineKey, HiOutlineTrash,} from "react-icons/hi2";
import PublicLayout from "../../components/layout/public/PublicLayout.tsx";
import {setToken as saveToken, getToken, TOKEN_KEYS} from "@/lib/auth.ts";
import {useApi} from "@/contexts/useApi.ts";
import {Check, AlertTriangle, Lightbulb} from "lucide-react";

export default function SetTokenPage() {
    const navigate = useNavigate();
    const {activeBackend} = useApi();
    const [token, setToken] = useState(() => getToken(activeBackend) || "");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setToken(getToken(activeBackend) || "");
    }, [activeBackend]);

    const handleSetToken = (e: React.FormEvent) => {
        e.preventDefault();
        if (token.trim()) {
            saveToken(token.trim(), activeBackend);
            setCopied(true);
            setTimeout(() => {
                navigate("/admin");
            }, 1000);
        }
    };

    const handleClearToken = () => {
        if (window.confirm("Are you sure you want to clear the token?")) {
            localStorage.removeItem(TOKEN_KEYS[activeBackend]);
            setToken("");
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(token);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const isValidToken = token.trim().length > 0;

    return (
        <PublicLayout>
            <style>{`
                .token-input-glow {
                    box-shadow: 0 0 20px rgba(50, 138, 241, 0.1);
                    transition: box-shadow 0.3s ease;
                }
                .token-input-glow:focus {
                    box-shadow: 0 0 30px rgba(50, 138, 241, 0.3);
                }
                .gradient-border {
                    background: linear-gradient(135deg, rgba(50, 138, 241, 0.5) 0%, rgba(26, 171, 139, 0.5) 100%);
                    padding: 1px;
                    border-radius: 1rem;
                }
                .gradient-border-inner {
                    background: rgb(1 6 24);
                    border-radius: calc(1rem - 1px);
                    padding: 2rem;
                }
            `}</style>

            <div className="min-h-screen flex items-center justify-center py-10 relative overflow-hidden">
                {/* Background Effects */}
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px]"/>
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cat-testing/10 rounded-full blur-[120px]" />
                </div>

                <div className="relative z-10 w-full max-w-2xl px-4">
                    <div className="gradient-border">
                        <div className="gradient-border-inner">
                            {/* Header */}
                            <div className="text-center mb-10">
                                <div className="flex justify-center mb-4">
                                    <div className="p-3 bg-primary/20 rounded-xl border border-primary/50">
                                        <HiOutlineKey className="w-8 h-8 text-primary"/>
                                    </div>
                                </div>
                                <h1 className="text-4xl font-bold text-foreground mb-3 font-heading">
                                    Bearer Token
                                </h1>
                                <p className="text-accent/80 text-lg max-w-md mx-auto">
                                    Set your admin authentication token
                                </p>
                            </div>

                            <form
                                onSubmit={handleSetToken}
                                className="space-y-6"
                            >
                                {/* Token Input */}
                                <div className="space-y-3">
                                    <label
                                        htmlFor="admin-token"
                                        className="text-sm font-bold uppercase tracking-widest text-accent/60 flex items-center gap-2">
                                        <div className="w-1 h-1 bg-primary rounded-full"/>
                                        Admin Token
                                    </label>
                                    <div className="relative group">
                                        <textarea
                                            id="admin-token"
                                            value={token}
                                            onChange={(e) =>
                                                setToken(e.target.value)
                                            }
                                            placeholder="Paste your bearer token here..."
                                            className="token-input-glow w-full h-32 rounded-xl p-4 bg-background/50 border border-border text-accent placeholder:text-accent/30 font-mono text-sm outline-none resize-none focus:border-primary"
                                        />
                                        {token && (
                                            <button
                                                type="button"
                                                onClick={copyToClipboard}
                                                className="absolute top-3 right-3 p-2 rounded-lg bg-border/50 hover:bg-primary/20 transition-colors"
                                                title="Copy token"
                                                aria-label="Copy token"
                                            >
                                                {copied ? (
                                                    <HiCheck className="w-5 h-5 text-cat-testing" />
                                                ) : (
                                                    <HiOutlineKey className="w-5 h-5 text-accent/60"/>
                                                )}
                                            </button>
                                        )}
                                    </div>
                                </div>

                                {/* Status */}
                                {token && (
                                    <div
                                        className={`p-4 rounded-xl flex items-center gap-3 ${
                                            isValidToken
                                                ? "bg-cat-testing/10 border border-cat-testing/30"
                                                : "bg-cat-framework/10 border border-cat-framework/30"
                                        }`}
                                    >
                                        <HiCheck
                                            className={`w-5 h-5 flex-shrink-0 ${
                                                isValidToken
                                                    ? "text-cat-testing"
                                                    : "text-cat-framework"
                                            }`}
                                        />
                                        <p
                                            className={`text-sm ${
                                                isValidToken
                                                    ? "text-cat-testing-light"
                                                    : "text-cat-framework-light"
                                            }`}
                                        >
                                            {isValidToken
                                                ? <span className="flex items-center gap-1"><Check className="w-4 h-4"/> Valid token - can access admin panel</span>
                                                : <span className="flex items-center gap-1"><AlertTriangle className="w-4 h-4"/> Please enter a token</span>}
                                        </p>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex gap-3 pt-4">
                                    <button
                                        type="submit"
                                        disabled={
                                            !token.trim() || !isValidToken
                                        }
                                        className="flex-1 py-4 px-6 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 group"
                                    >
                                        <HiCheck className="w-5 h-5 group-hover:scale-110 transition-transform" />
                                        Save & Continue
                                    </button>
                                    {token && (
                                        <button
                                            type="button"
                                            onClick={handleClearToken}
                                            className="px-6 py-4 rounded-xl font-bold text-foreground bg-cat-framework/30 hover:bg-cat-framework/50 transition-colors border border-cat-framework/30 hover:border-cat-framework/50 flex items-center justify-center gap-2"
                                            title="Clear token"
                                        >
                                            <HiOutlineTrash className="w-5 h-5" />
                                            Clear
                                        </button>
                                    )}
                                </div>

                                {/* Back Button */}
                                <button
                                    type="button"
                                    onClick={() => navigate("/")}
                                    className="w-full py-3 rounded-xl font-bold text-accent/70 bg-secondary hover:bg-secondary/80 transition-colors border border-border/40 hover:border-border/70 flex items-center justify-center gap-2 group"
                                >
                                    <HiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                                    Back to Home
                                </button>
                            </form>

                            {/* Info Section */}
                            <div className="mt-8 space-y-4">
                                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                                    <p className="text-xs text-accent/60 leading-relaxed">
                                        <span className="text-primary font-semibold flex items-center gap-1">
                                            <Lightbulb className="w-4 h-4"/> Bearer Token:
                                        </span>{" "}
                                        Once you set a token, it will be stored
                                        in browser's local storage and used for
                                        all API requests to authenticate your admin access.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
}
