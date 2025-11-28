import React from 'react';

const Projects: React.FC = () => {
  return (
    <div className="p-6 h-full flex flex-col">
      {/* View Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex p-1 bg-gray-200 dark:bg-gray-800 rounded-lg">
          <button className="px-4 py-1.5 bg-white dark:bg-gray-700 rounded shadow-sm text-sm font-medium text-gray-900 dark:text-white">Quadro</button>
          <button className="px-4 py-1.5 text-gray-500 dark:text-gray-400 text-sm font-medium hover:text-gray-900 dark:hover:text-white">Lista</button>
          <button className="px-4 py-1.5 text-gray-500 dark:text-gray-400 text-sm font-medium hover:text-gray-900 dark:hover:text-white">Calendário</button>
        </div>
        
        <div className="flex gap-3">
            <DropdownButton label="Status: Todos" />
            <DropdownButton label="Ordenar por" />
        </div>
      </div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex gap-6 min-w-[1000px] h-full">
          <KanbanColumn title="Planejamento">
            <KanbanCard 
              tag="Marketing" tagColor="bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300"
              title="Lançamento de Produto Alpha"
              desc="Campanha de marketing digital para o novo lançamento."
              progress={25}
              progressColor="bg-primary"
              date="30/11"
              avatars={["https://lh3.googleusercontent.com/aida-public/AB6AXuB2QEH1_cDAfOHgeiD59XBjhGiwkgKF7OSbUWczgZtkpWkLARLA_XcvmiQH8kSD889Hcf_wk_zBIN8dOQVIE5kiqw80q0_5RMlZNawmlCpIPiQTrizxvetx-qmh09MVHavbNBPd4DuzwSnQyWse_ULRIE8Gzf0DEWmTVzJgdGdxY5tsgzRUpeDVTWx4VyMTpOERH9X-v6-CYd93FoaHdmxe3ZhjhuoghvFxhqWTa_ZqiGAOOO-3FI2fAdLTFKbOPqkvWtoTX6KT3PJ8", "https://lh3.googleusercontent.com/aida-public/AB6AXuB7iff8UUnNZY8b59MBjFyx0Qf_fyt7nVfYLBe3A_8wsCEgM27JgR8UDzkAOgGYaFGY9lIVD1jkEg-AoI6CKg8OlSKtJnwu5tVAWagq9xtTEyJQoBTBRMU55V6rAhOxRSOIIpD3Ll0vDHvklvuGNCZRZco3nWpeIgxNF4_J_6KNl2FyDlrf4RifN88O9V6oImSdf5WBM2K1uSILlx8uELOJ0k9prHtExXHQkmyDSeBSbbGv2ZAs4N6MgHubPoGHV20XvDI9b2qpP32y"]}
            />
          </KanbanColumn>
          
          <KanbanColumn title="Em Execução">
            <KanbanCard 
              tag="Desenvolvimento" tagColor="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300"
              title="Redesign do Website"
              desc="Atualização da interface do usuário e experiência do usuário."
              progress={60}
              progressColor="bg-yellow-500"
              date="15/10"
              avatars={["https://lh3.googleusercontent.com/aida-public/AB6AXuDj6jz3IKAhnOBLpdbF-sK77XPfyJiFwXeNCZU3hq0nZQEheZMl9RpksYfeeYAy1IkjnM1Znrcazs6fUig-yNRioAffyUCHa4LXeBXAZM4cTjxGVAc5yCxG-0mUzRollj1pzFIySCcTgLvMZXRCpYBmWPUzdutgM4BMGywPeBz-fkXvWo1hZsdHuWHPvVcVrBs2fogSyggfHbg_GUyeFXtw9S07MDy2eSVmTPTh4crbtWW9qEQsm-gjlhuuu85b6ci38UZmDV7_qfu-", "https://lh3.googleusercontent.com/aida-public/AB6AXuD4I0y55SlcMBxVFVI8z8hil2sDGfzvxN9iBU9ReizRQzLdIOIjhBD4VEeMPeKrDVmTu0TUbvPIRgy1SZDQCNE51xSJpqGt0TlgqolVJPR4SRc4wJQW3XG3aH_sICwDxR2blWH7tJugT_GPNZpX1qHhI5Jlzi4uFu85sEecBvQtDtdY7HYxRWvYG_Y4nLk71euA0aacSaUXXdSa7uDMtu_z6rnOUZ3il5-AXJdVWJj8Edl5apXiSahsxxzIKIvztsyIn_gNRD2cjp3R", "https://lh3.googleusercontent.com/aida-public/AB6AXuDer5oLEOsWl6UOBglis7sNfPEzUw7zNqT-rs2YU1KY1me-hiuN8oDhNnH5wzr77e-RgEUvwKRNkoisDvgZQd-HMRY7uw57b1Rx05cIzTk-H9_0FxDNtbylM5wkDz0D0hPcbaymwIWjzccFImcf24r9fJ4UuWDKfp1T_GNGaAwZR_ekBDweW6CP_gbP9cXNpnKDRUd3Op7eopjYNua9Y5c63GwIvEzcWX3T4d1_-JqTbZkfxcQCOFchDpcUzir_5_dClSbXVdjnBjKj"]}
            />
          </KanbanColumn>

          <KanbanColumn title="Revisão">
            <KanbanCard 
              tag="RH" tagColor="bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300"
              title="Plano de Contratação Q4"
              desc="Definir novas vagas e iniciar processo seletivo."
              progress={90}
              progressColor="bg-red-500"
              date="28/09"
              avatars={["https://lh3.googleusercontent.com/aida-public/AB6AXuBfjIWJRfByY6glo6kHFWhgPV9I944BD4V-ClxU8JYhCk-GmzHPHgWyyVwlgAc738xzSqaXjhXww82SyyY6QhyP632zh_v317OvlddFnxPGv-si4LqScqt8APr694K69q7XYpOe94uQ-VMWX7AlaJMQtt3aWncc__tk4ptjAaNrkOIgeW-EWWd_U7evcxFoEqjVDk08hjy1m75Lng4WRfaxLcS7pqMmYALy3uhHUZGARBSDjOMJzXKLXgJy-jlHOOQ_XzXcgHdtEskQ"]}
            />
          </KanbanColumn>

          <KanbanColumn title="Concluído">
            <KanbanCard 
              tag="Operações" tagColor="bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300"
              title="Migração de Servidor"
              desc="Mover a infraestrutura para novo provedor de nuvem."
              progress={100}
              progressColor="bg-green-500"
              isDone
              avatars={["https://lh3.googleusercontent.com/aida-public/AB6AXuDq2RDtXbINBh1GnYy5-QNzLERVk5b93yXEeiwVc6mPlDRbkqLsZ6zMcS1mnXtip4YgTbH4TtAWECAQOHaOHMDlQjaO7hRMRdJmmZgS1S2ynaW58RUzozJAQnbDian0nU9ebDdufK9OsbaNhUBp-NHRuyroceidt6HfhXmkhnmYUQI9akIjeoN9ytZZ7LQ4AkcADV2EIxvPtBBB39VScPMStt6CjOYPJXcL6HFsQ4pYs5EtuMH7gyESaxxDqC0U-w8TTNWYuOs97R0s", "https://lh3.googleusercontent.com/aida-public/AB6AXuADAXtbcRSk6BiZTTxiyxlX69a02sCNx1ZSWpbv6mhjBiaWaJfsPuaYFHjGPRL4v5PceNFcgAQL3sVaXyWy61dgTw-jIVqC6hkDaYqvIqUof2Wn5keVOW0vJekpqIwcNarpgwOV0hdUPX0DWYrHs8Q7AyaACu8KV2kM0-VfJmb4rRoUKoreYk2AhTI0FcaWsByuCZ6MjL5j5tYL60cZ5EmhqXUypLHb7fbamHHPUzs5Vi9AgbV4dKff9LkYH37nqA3pMqce_wEinjLb"]}
            />
          </KanbanColumn>
        </div>
      </div>
    </div>
  );
};

const DropdownButton: React.FC<{label: string}> = ({ label }) => (
    <button className="flex h-8 items-center justify-center gap-x-2 rounded-lg bg-white dark:bg-gray-800 pl-4 pr-2 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium">
        {label}
        <span className="material-symbols-outlined text-gray-500" style={{fontSize: 20}}>expand_more</span>
    </button>
);

const KanbanColumn: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
    <div className="flex flex-col gap-4 w-[280px]">
        <h3 className="text-gray-900 dark:text-white text-base font-bold px-2">{title}</h3>
        <div className="flex flex-col gap-4">
            {children}
        </div>
    </div>
);

const KanbanCard: React.FC<{
    tag: string; 
    tagColor: string; 
    title: string; 
    desc: string; 
    progress: number; 
    progressColor: string;
    date?: string;
    avatars: string[];
    isDone?: boolean;
}> = ({ tag, tagColor, title, desc, progress, progressColor, date, avatars, isDone }) => (
    <div className={`rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-4 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer ${isDone ? 'opacity-80' : ''}`}>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${tagColor}`}>{tag}</span>
        <h4 className="font-bold text-gray-900 dark:text-white mt-3 mb-2">{title}</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">{desc}</p>
        
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-1">
            <span>Progresso</span>
            <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mb-4">
            <div className={`h-1.5 rounded-full ${progressColor}`} style={{ width: `${progress}%` }}></div>
        </div>
        
        <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
                {avatars.map((src, i) => (
                    <img key={i} src={src} alt="avatar" className="inline-block size-8 rounded-full ring-2 ring-white dark:ring-gray-800 object-cover" />
                ))}
            </div>
            <div className={`flex items-center gap-1 text-sm ${isDone ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400'}`}>
                <span className="material-symbols-outlined" style={{fontSize: 16}}>{isDone ? 'check_circle' : 'event'}</span>
                <span>{isDone ? 'Concluído' : date}</span>
            </div>
        </div>
    </div>
);

export default Projects;