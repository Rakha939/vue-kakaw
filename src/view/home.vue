<template>
  <section class="home">
    <div class="content">
      <h1>
        Hi, I'm <span class="highlight">Rakha</span> 👋
      </h1>
      <h2>Frontend Developer</h2>
      <p>
        I create modern, responsive, and user-friendly websites.
        Passionate about coding and turning ideas into digital reality.
      </p>

      <div class="buttons">
        <button class="btn primary">View Projects</button>
        <button class="btn secondary">Contact Me</button>
      </div>
    </div>

    <div class="image">
      <img src="https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" alt="Profile" />
    </div>
  </section>
</template>

<script>
export default {
  name: "Home"
}
</script>

<style scoped>
.home {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10%;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: white;
}

.content {
  max-width: 550px;
}

h1 {
  font-size: 48px;
  margin-bottom: 10px;
}

.highlight {
  color: #dce1e3;
}

h2 {
  font-weight: 400;
  margin-bottom: 20px;
  color: #94a3b8;
}

p {
  line-height: 1.6;
  margin-bottom: 30px;
  color: #4688da;
}

.buttons {
  display: flex;
  gap: 15px;
}

.btn {
  padding: 12px 25px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s ease;
}

.primary {
  background: #38bdf8;
  color: black;
}

.primary:hover {
  background: white;
}

.secondary {
  background: transparent;
  border: 2px solid #38bdf8;
  color: #38bdf8;
}

.secondary:hover {
  background: #38bdf8;
  color: black;
}

.image img {
  width: 25rem;
  height: 25rem;
  border-radius: 50%;
  background: white;
  padding: 20px;
  box-shadow: 0 0 30px rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}

</style>
