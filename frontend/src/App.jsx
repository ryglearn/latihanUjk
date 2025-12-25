import { useState, useEffect } from "react";
import "./App.css";
import Swal from "sweetalert2";
import axios from "axios";

function App() {
  const API_URL = "http://localhost:3000/api/siswa";

  const [siswa, setSiswa] = useState([]);
  const [mode, setMode] = useState("create");
  const [form, setForm] = useState({
    kode_siswa: "",
    nama: "",
    alamat: "",
    tanggal_lahir: "",
    gender: "",
  });

  // =====================
  // RESET FORM
  // =====================
  const resetForm = () => {
    setForm({
      kode_siswa: "",
      nama: "",
      alamat: "",
      tanggal_lahir: "",
      gender: "",
    });
    setMode("create");
  };

  // =====================
  // FETCH DATA
  // =====================
  const fetchSiswa = async () => {
    const res = await axios.get(API_URL);
    setSiswa(res.data);
  };

  useEffect(() => {
    fetchSiswa();
  }, []);

  // =====================
  // HANDLE INPUT
  // =====================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =====================
  // SUBMIT FORM
  // =====================
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (mode === "create") {
        await axios.post(API_URL, {
          nama: form.nama,
          alamat: form.alamat,
          tanggal_lahir: form.tanggal_lahir,
          gender: form.gender,
        });

        Swal.fire({
          icon: "success",
          title: "Sukses",
          text: "Data berhasil ditambahkan",
          timer: 1500,
          showConfirmButton: false,
        });
      } else {
        await axios.put(`${API_URL}/${form.id}`, {
          nama: form.nama,
          alamat: form.alamat,
          tanggal_lahir: form.tanggal_lahir,
          gender: form.gender,
        });

        Swal.fire({
          icon: "success",
          title: "Sukses",
          text: "Data berhasil diupdate",
          timer: 1500,
          showConfirmButton: false,
        });
      }

      resetForm();
      fetchSiswa();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Terjadi kesalahan",
      });
    }
  };

  // =====================
  // EDIT
  // =====================
  const handleEdit = (item) => {
    setForm({
      ...item,
      tanggal_lahir: item.tanggal_lahir ? item.tanggal_lahir.split("T")[0] : "",
    });
    setMode("edit");
  };

  // =====================
  // DELETE
  // =====================
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Yakin dihapus?",
      text: "Data akan terhapus permanen",
      showCancelButton: true,
      confirmButtonText: "Ya, hapus",
      cancelButtonText: "Batal",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchSiswa();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Terjadi kesalahan",
      });
    }
  };

  return (
    <div className="container mt-3">
      <div className="row">
        {/* ================= FORM ================= */}
        <div className="col-12 col-md-4 mb-3">
          <div className="card">
            <div className="card-header bg-primary text-white text-center">
              <strong>
                {mode === "create" ? "Tambah Siswa" : "Edit Siswa"}
              </strong>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {mode === "edit" && (
                  <div className="mb-3">
                    <label>KODE SISWA</label>
                    <input
                      type="text"
                      className="form-control"
                      value={form.kode_siswa}
                      disabled
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label>NAMA</label>
                  <input
                    type="text"
                    className="form-control"
                    name="nama"
                    value={form.nama}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>ALAMAT</label>
                  <input
                    type="text"
                    className="form-control"
                    name="alamat"
                    value={form.alamat}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>TANGGAL LAHIR</label>
                  <input
                    type="date"
                    className="form-control"
                    name="tanggal_lahir"
                    value={form.tanggal_lahir}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>GENDER</label>
                  <select
                    className="form-control"
                    name="gender"
                    value={form.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">--- Pilih Gender ---</option>
                    <option value="laki_laki">Laki-laki</option>
                    <option value="perempuan">Perempuan</option>
                  </select>
                </div>

                <button className="btn btn-primary">
                  {mode === "create" ? "Simpan" : "Update"}
                </button>

                {mode === "edit" && (
                  <button
                    type="button"
                    className="btn btn-secondary ms-2"
                    onClick={resetForm}
                  >
                    Batal
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* ================= TABLE ================= */}
        <div className="col-12 col-md-8">
          <div className="card">
            <div className="card-body">
              <div className="table-responsive">
                <table className="table table-striped table-bordered align-middle">
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Kode</th>
                      <th>Nama</th>
                      <th>Alamat</th>
                      <th>Tanggal Lahir</th>
                      <th>Gender</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {siswa.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td>{item.kode_siswa}</td>
                        <td>{item.nama}</td>
                        <td>{item.alamat}</td>
                        <td>
                          {new Date(item.tanggal_lahir).toLocaleDateString(
                            "id-ID"
                          )}
                        </td>
                        <td>{item.gender}</td>
                        <td className="text-nowrap">
                          <button
                            className="btn btn-primary btn-sm me-2"
                            onClick={() => handleEdit(item)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDelete(item.id)}
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
