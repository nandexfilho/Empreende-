import React from 'react';

const mentors = [
  { name: "Ana Silva", role: "Especialista em Marketing Digital", bio: "Com mais de 10 anos de experiência, ajudo startups a escalarem suas estratégias.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA0iJplEwX0zgHa9QyCcAdYsG0ZuGEHQMiMcAtCZdhw-E-uabhcJYUqxURCNWUVdk6qxp4xz_xKIwGbIZv9JPUJdbRlRbUMqVccMU7iVKIVzf7DVCMMQOHuyws3XGtTv1xw3VBYGIjHWY5BcNFq_c9wFSMAgb2MPCW1P8D3R6IeTXXbtPXOg7O0uhVk25cGBb9lOFJK8E2T91LUBldbC9SgtfvDvll1xsElniCVL557xaB0bpzdhl5n5iibq_ZMdGppL4C2ppYGP2X_" },
  { name: "Carlos Pereira", role: "Consultor Financeiro", bio: "Estruturo a saúde financeira do seu negócio para o crescimento sustentável.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2G-0eBtGS6PrBohFjAyJHOo_ZSP4GniSgMPLfdwfe7lz0SlNlU8j0nLxpuFNrKyS4VlkCIovcTVhKbzuuAwGD2GdAj-SrMV0lcp5N2zCgD7d7ld-7enqRJM55Tmtu4OV0IVm5lptCaM5bC1Sjsdnt3lUBjnTty97ja6j6iOcdv5zCJO82haCOjx-d0dAMDxdjInkcXojDRNWcoME38DixCfFviyJUeTuVAUP3fiWqvXnY-xfKT0gmnlWMt1c280hxK_G-eL3L_Wgj" },
  { name: "Beatriz Costa", role: "Mentora de Liderança", bio: "Desenvolvo líderes e equipes de alta performance para superar desafios.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaYDMSBcCbQV0ua-v1qgAPC0E1EQQ6iJfXhRYqrJILJtjOmjd6xdCAdesql5JeIPowhP0lUOKZ9mw3jP65pIPcFOzL8xvc2QSQIV_iprpBeUwtUNPRr1LymPcYabORmX1blTuDZRVYOW7vPKggxtjvsvEhhXjyIznhL9-GuKqCdwhO_GyttjHXDrHh9-lMJ8WlHI_LB8kSGz_6nVvl6EUtpxJ1kC7-QE6IafFdtBkWfa_b8whOjJvn572z2oIESFTBVu-RUiu0KpP9" },
  { name: "Ricardo Souza", role: "Especialista em Inovação", bio: "Guio empresas na transformação digital e implementação de novas tecnologias.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCME1XyW9IjB70t40VrBIf-MV0PIislwwWBTWonKqeF-m-btJ46eIMAjmMnSMigvzEtDMh6iczHOWkquNiwHGnCJ8DlnoIoeTxmnmbt-hXWAi44t09bR8vCaKS_a2lKEc1dfgjV0ZrvJM0HSG8cgRShVRnsBbP2QSgFLSDi0psosJZ_AKS8v3eEzN2tuc8W3_kWZxcYfpD7cb6Kc4351sKX-v0tkljztV2M6zdedsbhvftIXdWtr0VTJ1tdtAAdZlrQZMnsqlhzyz7R" },
  { name: "Fernanda Lima", role: "Consultora de Vendas B2B", bio: "Otimizo processos comerciais e treino equipes para fechar grandes contratos.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD_WhUrD22T-8lq30-3BLEECj88E88-IRCbp-I_wYJYFzJe-_Ng0uPBi1B7fcUsjpvNAZprM9_qV8BiZHrsHuJ7oiTls9owNSffQM-yae6A46YM_3bEC5Ate54kt3IaSlt9QS-G3RYQvyBv5gp3h8y5SjfYEADiCQbLmxNeNrKN8KphKptvirKQghL9O1us79i4geD4U6JPBj7GJIN04qOilfINN2MYtu0cX1rTbFRpQZYucaMsGySJnysXCGCWZ2mlZwP2aBlWNuqW" },
  { name: "Marcos Oliveira", role: "Mentor de Produto e UX", bio: "Ajudo a criar produtos digitais que os usuários amam, focando em usabilidade.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCitJyLgBa-vg_7rbl5qOuKAIP6JuogFSmhDpZQTJQF6vv-pK8iT_tSByWvdawLhdU-x4TAq4TEkOmREXAaImi25uU1C2rvxeeKktvBeawWmULy2pFgnuwSZ6-6s4Fh3g0Ga7YCvoQgtU2GXEJ9OODMYjXLvmoVszl0UQaJcvQYuc37YVDzEyhssEx7h5qyOD3wsE8FkDpPdwymqdEW4wWa8zVLkJmLf6NdBg_Iix0JNn0x324Ty50_Uecb2bMTPOQbm-zIa5FcFS0l" },
];

const Mentorship: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white mb-2">Encontre o especialista ideal</h1>
        <p className="text-gray-500 dark:text-gray-400">Busque e agende sessões com mentores ou consultores especializados.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="lg:col-span-1">
          <div className="sticky top-6 space-y-6">
            <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Filtros</h3>
            
            {/* Search */}
            <div className="relative">
               <span className="material-symbols-outlined absolute left-3 top-2.5 text-gray-500">search</span>
               <input type="text" placeholder="Pesquise por nome..." className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent" />
            </div>

            {/* Specialties */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">Especialidades</h4>
              {['Marketing', 'Finanças', 'Tecnologia', 'Liderança', 'Vendas'].map(spec => (
                <label key={spec} className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 cursor-pointer">
                  <input type="checkbox" className="rounded text-primary focus:ring-primary/50 border-gray-300 dark:border-gray-600 dark:bg-gray-700" />
                  <span>{spec}</span>
                </label>
              ))}
            </div>

            {/* Type */}
            <div className="space-y-3">
              <h4 className="font-semibold text-gray-700 dark:text-gray-300">Tipo</h4>
              <label className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 cursor-pointer">
                <input type="radio" name="type" className="text-primary focus:ring-primary/50 border-gray-300 dark:border-gray-600 dark:bg-gray-700" />
                <span>Mentor</span>
              </label>
              <label className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 cursor-pointer">
                <input type="radio" name="type" className="text-primary focus:ring-primary/50 border-gray-300 dark:border-gray-600 dark:bg-gray-700" />
                <span>Consultor</span>
              </label>
            </div>
          </div>
        </aside>

        {/* Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {mentors.map((mentor, i) => (
              <div key={i} className="flex flex-col bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-lg transition-shadow text-center">
                 <div className="mx-auto mb-4 w-24 h-24 rounded-full bg-cover bg-center" style={{backgroundImage: `url('${mentor.img}')`}}></div>
                 <h3 className="text-lg font-bold text-gray-900 dark:text-white">{mentor.name}</h3>
                 <p className="text-primary text-sm font-medium mb-3">{mentor.role}</p>
                 <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex-grow">{mentor.bio}</p>
                 <button className="w-full py-2 bg-primary/10 text-primary rounded-lg text-sm font-bold hover:bg-primary/20 transition-colors">
                   Ver Perfil e Agendar
                 </button>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-8 gap-2">
             <button className="p-2 text-gray-500 hover:text-primary"><span className="material-symbols-outlined">chevron_left</span></button>
             <button className="w-10 h-10 rounded-lg bg-primary text-white font-bold text-sm">1</button>
             <button className="w-10 h-10 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">2</button>
             <button className="w-10 h-10 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">3</button>
             <span className="text-gray-500">...</span>
             <button className="p-2 text-gray-500 hover:text-primary"><span className="material-symbols-outlined">chevron_right</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mentorship;