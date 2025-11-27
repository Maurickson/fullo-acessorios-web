import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.heroContainer}>
      {/* Imagem de Fundo - Usando uma imagem de joias lifestyle */}
      <img
        src="https://images.unsplash.com/photo-1531995811006-35cb42e1a026?q=80&w=1470&auto=format&fit=crop"
        alt="Coleção de Verão Fullô"
        className={styles.heroImage}
      />

      <div className={styles.content}>
        <h1 className={styles.title}>Nova Coleção Radiante</h1>
        <p className={styles.subtitle}>
          Peças banhadas a ouro para iluminar seu dia a dia.
        </p>
        <button className={styles.ctaButton}>Ver Lançamentos</button>
      </div>
    </section>
  );
};

export default Hero;
