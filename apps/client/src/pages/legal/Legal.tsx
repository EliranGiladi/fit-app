import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "../../layout/header/Header";
import Footer from "../../layout/footer/footer";
import { useAuth } from "../../context/Context";
import { useLanguage } from "../../context/LanguageContext";
import { deleteAccount } from "../../api/users";
import { SUPPORT_EMAIL } from "../../config/support";
import "./legalStyle.scss";

const LegalLayout = ({ children }: { children: React.ReactNode }) => (
    <>
        <Header />
        <main className="legal-page">
            <article className="legal-card">{children}</article>
        </main>
        <Footer />
    </>
);

export const PrivacyPolicy = () => {
    const { t } = useLanguage();
    const p = t.legal.privacy;

    return (
        <LegalLayout>
            <h1 className="legal-title">{p.title}</h1>
            <p className="legal-updated">{p.updated}</p>
            <p className="legal-intro">{p.intro}</p>
            {p.sections.map((section) => (
                <section key={section.heading} className="legal-section">
                    <h2>{section.heading}</h2>
                    <p>{section.body}</p>
                </section>
            ))}
            <section className="legal-section">
                <h2>{p.contactHeading}</h2>
                <p>
                    {p.contactBody}{" "}
                    <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
                </p>
            </section>
        </LegalLayout>
    );
};

export const AccountDeletion = () => {
    const { t } = useLanguage();
    const { userRole, setUserRole } = useAuth();
    const navigate = useNavigate();
    const d = t.legal.accountDeletion;

    const [confirming, setConfirming] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const isLoggedIn = userRole !== null && userRole !== undefined;

    const handleDelete = async () => {
        setDeleting(true);
        try {
            await deleteAccount();
            toast.success(d.deleted);
            setUserRole(null);
            navigate("/");
        } catch (error) {
            console.error(error);
            toast.error(d.error);
            setDeleting(false);
            setConfirming(false);
        }
    };

    return (
        <LegalLayout>
            <h1 className="legal-title">{d.title}</h1>
            <p className="legal-intro">{d.intro}</p>

            <section className="legal-section">
                <h2>{d.dataTitle}</h2>
                <ul className="legal-list">
                    {d.data.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
                <p className="legal-warning">{d.warning}</p>
            </section>

            <section className="legal-section legal-delete-box">
                {isLoggedIn ? (
                    confirming ? (
                        <div className="legal-confirm">
                            <h2>{d.confirmTitle}</h2>
                            <p>{d.confirmText}</p>
                            <div className="legal-actions">
                                <button
                                    type="button"
                                    className="legal-btn legal-btn-danger"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >
                                    {deleting ? d.deleting : d.confirmYes}
                                </button>
                                <button
                                    type="button"
                                    className="legal-btn legal-btn-ghost"
                                    onClick={() => setConfirming(false)}
                                    disabled={deleting}
                                >
                                    {d.confirmCancel}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <>
                            <p>{d.signedInNote}</p>
                            <div className="legal-actions">
                                <button
                                    type="button"
                                    className="legal-btn legal-btn-danger"
                                    onClick={() => setConfirming(true)}
                                >
                                    {d.deleteButton}
                                </button>
                            </div>
                        </>
                    )
                ) : (
                    <>
                        <p>{d.signedOutNote}</p>
                        <div className="legal-actions">
                            <Link to="/login" className="legal-btn legal-btn-primary">
                                {d.loginLink}
                            </Link>
                        </div>
                    </>
                )}
            </section>

            <section className="legal-section">
                <h2>{d.supportTitle}</h2>
                <p>
                    {d.supportText}{" "}
                    <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
                </p>
            </section>
        </LegalLayout>
    );
};
