function HomePageView() {
  return (
    <section className="page">
      <h1>Welcome back</h1>
      <p>
        Sen artiq login olmusan. Bu hisse protected route kimi isleyir ve token
        yoxdursa birbasa auth/login sehifesine yonlendirir.
      </p>
    </section>
  )
}

export default HomePageView
