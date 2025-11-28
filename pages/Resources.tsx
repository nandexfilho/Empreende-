import React from 'react';

const resources = [
  { title: "Como Validar sua Ideia de Negócio", type: "Artigo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCq2KJeKELRQU51mzFywm0pYDMD6vHOD-UR28w_mGLuZwKysmfyULD0IKFGalt7gMI6Q8OtcJrxmKl8ci9fdaLmlx9DL3RrdkNCBVlh8pgX8MdaZv0FcllispPVx0Cq4StO3mQghsZ31Xj1w8tGw8NU_Wm1baGXx-vnNqNUQ2UxSAP_SIqjpLUhhDSCYGIo6nBadD3bEPU_leg9NNI0RZ4t8CIqQosnOCmtMdaac0dALYEa2oTXk63plSx3x4Dzsut0NQNBVVLdRW8K" },
  { title: "Modelo de Plano Financeiro", type: "Modelo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD71XzQQI-s-tc7aEr4p7fiMcXow61IYe9XOaC9t7qohDjRpjlFlRKBCc2AfHiav6o8jQxNQNYOWwHp2nNEtjfePYrKwWGQisuZQn4nfARiXXKyMr952IdRTCmIjEUu2t_S_esmm_5Ep3T_5VBzqoaGxj3ovHQPdqsoCRO4kd3QqZXs7Ry3QP7vzUV1LIXvJmDLcJ8asDYP0s2AjJSapPfSN9kZoDDU6aFap60qGghkXnXOUY3VXLjcW73RetZBJWFJnso1P8rNrm_-" },
  { title: "Ferramenta de Análise SWOT", type: "Ferramenta", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGQP-fIz1UFmLbt9Yyb4cLRIK37odgcStpEsWbuoRFx2I9_SJeN9degiWNvLGHHlJ4vB8n4VRgPdvpYvyvW0mw45h13pXUko_aWQdCL47TsQeG6QpOzbCFIGtUeEF8M0cuo6dBYxeAVCQVwdNcxYbmgNqZZVO78KKLoqGLHDKF6GJvvQWHhKfsnEVXkvoKvWN1zxECif6RtyHiIx4BgFR_iz68rsVFYhc6O8skBVQsl5IoK7giJ8XL98DYzv-a5tJEKNef2U7On_7b" },
  { title: "Guia Completo de Marketing Digital", type: "Artigo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx8UNj7XJyHr_FPMPDWPpgSiFKoAQ_zkdWZqEkTQ_-Jd_djGVNyntJjEDGF0cZ06e0U0ydCimuo94Bh3EkNrzRktYY163MNYvqHjSZE_B2uMSR5O7qffXB4rz56sHoJbxn06LNtLaIhKg_7mCdkR4ytSg3lwSP4v7mdVkgI_ZlAubXxnYiUrY2ESN0wLGBTNHfE6oN69n0fIllYI_9Yla8CiiMZHGIv4qMIs2Hipl-Eaiey-rKDrJ3_UU1Z1Y2CSzHGhnBM10BCDXT" },
  { title: "Checklist Jurídico para Startups", type: "Artigo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCWp0tXRghddRQ5H1uTF89T0po_Zu4ly2ynCH3V23IbXtnE_CDrNCgEXaM7Lj0Ayx-MGPfBYBIAUPb3_AR4NmwrA1pDkCMFk_f1XbwU8szEZjR2c0ij9NuT3ML4lmf2ab1zlHcCXMYbo5MaIKNlii2O_eqUHDCkUWlzxV_Zi1E34R920F-Jn_FAY5OLT9lVDa9hh30weyT7LU0R6sojlQPhCAbUgdmu_iKJiOBm0-Sd3P5FFtmU9Dd6Mc2aqRzBcS8lZv3LdmOJrzwC" },
  { title: "Planilha de Controle de Fluxo de Caixa", type: "Modelo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDVhm5PdVnWMABRkuZ3WhYuzfpdROfytNZsLVtc1-h2DlrGbLmbOhvpz0zhjow5LQP2pko7HuYMU1FLLHJmunhucqbDBhWf40LL7NXt1BGmNjU3tlU3mbHbvUIbT9x2kIPFDnCqSZJAAtZ3CHtvCpXbFGeGUEdybdpBHi8Ri8NzjErZrzwYonTEiU1EDaPT2JfsLzpmduhwWEfvvXrt4761YK2zXVhEiUS-Ft1EhHemNt5PNxl-eT8scIpfKsWUbXKuQcE8o_kCzAuy" },
  { title: "Como Construir um MVP de Sucesso", type: "Artigo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBf4rZHE097XzZxDbADfA9Gq6EGnBIBdQcK9FEPNL3mQpJnTIYJGeewEmpgfFw6sj2I1ZKphjpK98Q5xQC8coOpDn8vVAYGC1oqmVagE4IprfPI0kr6Cwm8iraSoFvMWOxFDUVdGazn6LOzEOugFjinOjLhdrk-OJQ7CHrVUOOjiBllmWLX3wtHAZTeO-FaeUxXgoqjhzOvWqYf1HToth12uQIRF-3nORD0c_WiS0Xo8ItIq09RMEC1Qq_CofebJbhr2Jov1oFljzzN" },
  { title: "Técnicas de Vendas para Empreendedores", type: "Artigo", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuALRLIqQrFrY_RPdv-MD-KX0orXME0g7qwaMjm-dtNyd7ENDD-CgjV1dtin_zSPqRjLcRDFPKSJJM1_-73oshEowbd0l3S6lhz2MaNKQeLRhpNkSjT6hIOCUIu-_e17kpk9-YzKeXLPLMOA8XMzNFmvbX3dHFu5vJ8ZxHazkXDl9tgk696NMhcPdkE_z2DW3sudrUbpZbrJK3fVznOuKXz9bVQ_gdIWIREac0N8AUO7CtIQQ1u8r_F9-1zZkyDxw31MyU7kVHCPe1l1" },
];

const Resources: React.FC = () => {
  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col gap-2 mb-6">
        <h1 className="text-4xl font-black text-gray-900 dark:text-white tracking-tight">Biblioteca de Recursos</h1>
        <p className="text-gray-500 dark:text-gray-400">Encontre artigos, ferramentas e modelos para impulsionar o seu projeto.</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-6">
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-gray-500">search</span>
          </div>
          <input 
            type="text" 
            className="w-full pl-10 pr-4 py-3 rounded-lg border-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 shadow-sm focus:ring-2 focus:ring-primary" 
            placeholder="Pesquisar artigos, ferramentas, modelos..." 
          />
        </div>

        <div className="flex flex-wrap gap-2">
           <FilterPill label="Todos" active />
           <FilterPill label="Artigos" />
           <FilterPill label="Modelos" />
           <FilterPill label="Ferramentas" />
           <FilterPill label="Validação" />
           <FilterPill label="Marketing" />
           <FilterPill label="Finanças" />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {resources.map((res, index) => (
          <div key={index} className="group flex flex-col gap-3 cursor-pointer">
            <div className="w-full aspect-video bg-cover bg-center rounded-lg overflow-hidden shadow-sm group-hover:shadow-md transition-shadow">
               <div 
                 className="w-full h-full transform group-hover:scale-105 transition-transform duration-300 ease-in-out bg-cover bg-center" 
                 style={{backgroundImage: `url('${res.image}')`}}
               ></div>
            </div>
            <div>
               <h3 className="font-bold text-gray-900 dark:text-white text-base leading-tight group-hover:text-primary transition-colors">{res.title}</h3>
               <p className="text-gray-500 dark:text-gray-400 text-sm">{res.type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const FilterPill: React.FC<{label: string; active?: boolean}> = ({ label, active }) => (
  <button className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-primary text-white' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
    {label}
  </button>
);

export default Resources;