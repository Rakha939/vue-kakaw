<template>
  <section class="student">
    <div class="container">
      <h2>🎓 Student</h2>
      <p class="subtitle">Informatics Student & Future Developer</p>

      <div class="cards">
        <div class="card">
          <h3>Student</h3>
          <p>SMK YADIKA SOREANG</p>
          <span>2024 - 2027</span>
        </div>

        <div class="card">
          <h3>Skills</h3>
          <p>HTML, CSS, JavaScript, Vue</p>
        </div>

        <div class="card">
          <h3>Goals</h3>
          <p>Become a professional Frontend Developer.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Student"
}
</script>

<style scoped>
.student {
  padding: 100px 10%;
  background: linear-gradient(90deg, rgba(2, 0, 36, 1) 0%, rgba(9, 9, 121, 1) 35%, rgba(0, 212, 255, 1) 86%);
  text-align: center;
  height: 46rem;
}

.subtitle {
  color: #9ca3af;
  margin-bottom: 40px;
}

.cards {
  display: flex;
  justify-content: center;
  gap: 30px;
  flex-wrap: wrap;
  color: white;
}

.card {
  background: #2758d4;
  padding: 30px;
  border-radius: 15px;
  width: 260px;
  transition: 0.3s ease;
}

.card:hover {
  transform: translateY(-8px);
  box-shadow: 0 0 25px rgba(56,189,248,0.4);
}

.card h3 {
  color: #ffffff;
  margin-bottom: 10px;
}
p{
    color: #ffffff;
}
.card span {
    color: #ffffff;
}
</style>
