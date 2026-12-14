const PHASES = [
  {
    number: "01",
    route: "Mulai /workspace/new",
    title: "Ruang & Dewasa Ayu",
    description:
      "Pilih Memadik, Ngerorod, atau Nyentana, kabupaten Bali, tanggal dewasa ayu, dan target biaya.",
    output: "Output: Ruang privat + Skor Kesiapan",
  },
  {
    number: "02",
    route: "Wizard & 30+ Katalog",
    title: "Upacara & Banten",
    description:
      "Susun tahapan prosesi dan tinjau kebutuhan banten bersama Pemangku serta Serati setempat.",
    output: "Output: Prosesi & status tinjauan",
  },
  {
    number: "03",
    route: "Hingga 15 Anggota",
    title: "Tim, Biaya & Tamu",
    description:
      "Bagi Tugas Saya, catat DP Purusa-Pradana, kelola Vendor Kanban, import CSV & kirim /rsvp.",
    output: "Output: Progres & daftar hadir",
  },
  {
    number: "04",
    route: "Hari-H & Arsip",
    title: "Live WITA & Offline",
    description:
      "Kawal segmen aktif jam WITA, cetak Paket Offline A4 tanpa sinyal, dan simpan arsip permanen.",
    output: "Output: Rundown A4 + 7 CSV",
  },
];

export function HowItWorksJourney() {
  return (
    <ol className="ck-roadmap-grid">
      {PHASES.map((phase) => (
        <li key={phase.number} className="ck-phase-card">
          <div className="ck-phase-head">
            <span className="ck-phase-num">{phase.number}</span>
            <span className="ck-phase-route">{phase.route}</span>
          </div>
          <hr className="ck-phase-divider" />
          <h3>{phase.title}</h3>
          <p>{phase.description}</p>
          <div className="ck-phase-output">{phase.output}</div>
        </li>
      ))}
    </ol>
  );
}
