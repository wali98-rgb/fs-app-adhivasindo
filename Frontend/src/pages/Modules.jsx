import React, { useEffect, useState } from "react";
import {
    createModule,
    deleteModule,
    getModules,
    updateModule,
} from "../services/api";
import '../assets/Layout.css';
import '../assets/Module.css';
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import usePageTitle from "../hooks/usePageTitle";
import Profile from "../components/Profile";

const Modules = () => {
    const [modules, setModules] = useState([]);
    const [search, setSearch] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5; // tampilkan 10 data per halaman
    const [form, setForm] = useState({
        id_module: null,
        cover: null,
        name: "",
        class_name: "",
        category: "",
    });

    usePageTitle('Modules Page')

    // Fetch modules dari backend
    const fetchModules = async () => {
        const data = await getModules();
        setModules(data);
    };

    useEffect(() => {
        fetchModules();
    }, []);

    // Filter hasil pencarian
    const filteredModules = modules.filter((m) =>
        m.class_name.toLowerCase().includes(search.toLowerCase()) ||
        m.category.toLowerCase().includes(search.toLowerCase()) ||
        m.name?.toLowerCase().includes(search.toLowerCase())
    );

    // 🔹 Pagination logic
    const totalPages = Math.ceil(filteredModules.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedModules = filteredModules.slice(startIndex, endIndex);

    const goToPage = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("name", form.name);
        formData.append("class_name", form.class_name);
        formData.append("category", form.category);

        if (form.cover) {
            formData.append("cover", form.cover);
        }

        if (form.id_module) {
            // Update
            await updateModule(form.id_module, formData);
        } else {
            // Create
            await createModule(formData);
        }

        setForm({ id_module: null, cover: null, name: "", class_name: "", category: "" });
        fetchModules();
    };

    const handleEdit = (m) => {
        setForm({
            id_module: m.id_modul,
            cover: null, // cover tidak bisa langsung dimasukkan, hanya bisa upload baru
            name: m.name,
            class_name: m.class_name,
            category: m.category,
        });
    };

    const handleDelete = async (id) => {
        await deleteModule(id);
        fetchModules();
    };

    return (
        <div className='master-page d-flex'>
            <div className="section-left" style={{ width: '70%' }}>
                <Navbar search={search} onSearch={setSearch} />
                <div className="main-content d-flex">
                    <Sidebar />
                    <div className="main-section" style={{ width: '75%' }}>
                        <h1>Modul Kompetensi</h1>

                        <form onSubmit={handleSubmit}>
                            <input
                                type="file"
                                onChange={(e) => setForm({ ...form, cover: e.target.files[0] })}
                            />

                            <input
                                type="text"
                                placeholder="Masukkan Nama Modul"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />

                            <input
                                type="text"
                                placeholder="Masukkan Nama Kelas"
                                value={form.class_name}
                                onChange={(e) => setForm({ ...form, class_name: e.target.value })}
                            />

                            <input
                                type="text"
                                placeholder="Masukkan Kategori Modul"
                                value={form.category}
                                onChange={(e) => setForm({ ...form, category: e.target.value })}
                            />

                            <button type="submit">
                                {form.id_module ? "Update" : "Create"}
                            </button>
                        </form>

                        <table cellPadding="8" style={{ marginTop: "20px" }}>
                            <thead>
                                <tr>
                                    <th>Cover</th>
                                    <th>Nama Modul</th>
                                    <th>Kelas Modul</th>
                                    <th>Kategori Modul</th>
                                    <th>Tindakan</th>
                                </tr>
                            </thead>

                            <tbody>
                                {paginatedModules.length > 0 ? (
                                    paginatedModules.map((m) => (
                                        <tr key={m.id_modul}>
                                            <td>
                                                {m.cover && (
                                                    <img src={`http://localhost:8000/${m.cover}`} alt="cover" width="80" />
                                                )}
                                            </td>
                                            <td>{m.name}</td>
                                            <td>{m.class_name}</td>
                                            <td>{m.category}</td>
                                            <td>
                                                <div className="act d-flex gap-1">
                                                    <button className="bg-warning" onClick={() => handleEdit(m)}>Edit</button>
                                                    <button className="bg-danger" onClick={() => handleDelete(m.id_modul)}>Delete</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: "center" }}>
                                            Tidak ada data
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                        {/* 🔹 Pagination Controls */}
                        <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
                            <button disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)}>
                                Prev
                            </button>
                            {[...Array(totalPages)].map((_, idx) => (
                                <button
                                    key={idx + 1}
                                    onClick={() => goToPage(idx + 1)}
                                    style={{
                                        fontWeight: currentPage === idx + 1 ? "bold" : "normal",
                                    }}
                                >
                                    {idx + 1}
                                </button>
                            ))}
                            <button disabled={currentPage === totalPages} onClick={() => goToPage(currentPage + 1)}>
                                Next
                            </button>
                        </div>

                        <Footer />
                    </div>
                </div>
            </div>
            <div className="section-right" style={{ width: '30%' }}>
                <Profile />
            </div>
        </div>
    );
};

export default Modules;
