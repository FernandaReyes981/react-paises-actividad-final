import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,population,capital"
    )
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredCountries = data.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase())
  );

  // Datos para paginación
  const totalPages = Math.ceil(filteredCountries.length / itemsPerPage);
  const indexStart = (currentPage - 1) * itemsPerPage;
  const indexEnd = indexStart + itemsPerPage;
  const paginatedCountries = filteredCountries.slice(indexStart, indexEnd);

  // Cambiar página
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className={darkMode ? "bg-dark text-light min-vh-100" : "bg-light"}>
      <nav
        className={
          darkMode ? "navbar navbar-dark bg-black mb-4" : "navbar navbar-light bg-primary mb-4"
        }
      >
        <div className="container d-flex justify-content-between">
          <span className="navbar-brand mb-0 h1 text-white">
            Países con React — Actividad Final
          </span>

          <button
            className="btn btn-outline-light"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀ Modo Claro" : "Modo Oscuro"}
          </button>
        </div>
      </nav>

      <div className="container">
        <input
          type="text"
          className="form-control mb-4"
          placeholder="Buscar país..."
          value={search}
          onChange={(e) => {
            setCurrentPage(1); 
            setSearch(e.target.value);
          }}
        />

        {loading && (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status"></div>
          </div>
        )}

        {!loading && (
          <>
            <div className="row">
              {paginatedCountries.map((item) => (
                <div
                  className="col-12 col-sm-6 col-md-4 col-lg-3 mb-3"
                  key={item.name.common}
                >
                  <div
                    className="card h-100 shadow-sm"
                    style={{
                      background: darkMode ? "#1d1d1d" : "white",
                      color: darkMode ? "white" : "black",
                    }}
                  >
                    <img
                      src={item.flags?.png}
                      alt={item.name.common}
                      className="card-img-top"
                      style={{ height: "150px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <h5 className="card-title">{item.name.common}</h5>
                      <p className="card-text">
                        <strong>Capital:</strong>{" "}
                        {item.capital ? item.capital[0] : "Sin capital"} <br />
                        <strong>Población:</strong>{" "}
                        {item.population.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <nav>
              <ul className="pagination justify-content-center mt-4">
                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => handlePageChange(currentPage - 1)}>
                    Anterior
                  </button>
                </li>

                {Array.from({ length: totalPages }, (_, i) => (
                  <li
                    key={i}
                    className={`page-item ${currentPage === i + 1 ? "active" : ""}`}
                  >
                    <button
                      className="page-link"
                      onClick={() => handlePageChange(i + 1)}
                    >
                      {i + 1}
                    </button>
                  </li>
                ))}

                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                  <button className="page-link" onClick={() => handlePageChange(currentPage + 1)}>
                    Siguiente
                  </button>
                </li>
              </ul>
            </nav>
          </>
        )}
      </div>
    </div>
  );
}

export default App;



