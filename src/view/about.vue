<template>
  <section class="about">
    <div class="about-container">
      
      <div class="about-image">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTDIuuOwbTQc8f-1bs2Dk3yHlSzAkHdrr4og&s" alt="Profile">
      </div>

      <div class="about-content">
        <h2>About Me</h2>
        <p>
          Hello! I'm <span class="highlight">Rakha</span>, a passionate
          Software Engineering student who loves building modern websites.
        </p>

        <p>
          I enjoy learning new technologies, solving problems, and turning
          ideas into interactive digital experiences.
        </p>

        <div class="info">
          <div>
            <strong>Name:</strong>
            <span>Rakha</span>
          </div>
          <div>
            <strong>Age:</strong>
            <span>17</span>
          </div>
          <div>
            <strong>Focus:</strong>
            <span>Frontend Development</span>
          </div>
        </div>

        <button class="btn">Download CV</button>
      </div>

    </div>
  </section>
</template>

<script>
export default {
  name: "About"
}
</script>

<style scoped>
.about {
  padding: 100px 10%;
  background: linear-gradient(90deg, #4b6cb7 0%, #182848 100%);
  color: white;
  height: 46rem;
}

.about-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
  flex-wrap: wrap;
}

.about-image img {
  width: 350px;
  border-radius: 20px;
  box-shadow: 0 0 40px rgba(56,189,248,0.3);
}

.about-content {
  max-width: 550px;
}

.about-content h2 {
  font-size: 36px;
  margin-bottom: 20px;
}

.highlight {
  color: #38bdf8;
}

.about-content p {
  margin-bottom: 15px;
  color: #cbd5e1;
  line-height: 1.6;
}

.info {
  margin: 20px 0;
}

.info div {
  margin-bottom: 10px;
}

.btn {
  margin-top: 20px;
  padding: 10px 25px;
  border-radius: 8px;
  border: none;
  background: #38bdf8;
  color: black;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.btn:hover {
  background: white;
}
</style>
