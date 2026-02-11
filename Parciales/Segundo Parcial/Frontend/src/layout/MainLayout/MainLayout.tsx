import React from "react";
import styles from "./MainLayout.module.css";

type Props = {
    readonly tytleHeader: string;
    readonly body: React.ReactNode;
    readonly footer: React.ReactNode;
};

function MainLayout({tytleHeader, body, footer}: Props) {
    return(
        <>
        <div className={styles.bodyLayout}>
            <header className={styles.header}>
                <h1>{tytleHeader}</h1>
            </header>
            <main className={styles.main}>
                {body}
            </main>
            <footer className={styles.footer}>
                {footer}
            </footer>
        </div>
        </>
    );
}

export default MainLayout;
