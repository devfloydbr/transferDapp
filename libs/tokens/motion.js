// Os mesmos tempos valem para o Framer Motion (web) e o Reanimated (celular).
export const motion = {
  duration: { fast: 150, base: 280, slow: 620 },
  ease: {
    standard: [0.2, 0, 0, 1],
    // Passa um pouco do ponto e volta, como papel que se solta.
    snap: [0.34, 1.56, 0.64, 1]
  }
}
