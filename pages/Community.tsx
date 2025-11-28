import React from 'react';

const Community: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Left */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-4 flex flex-col gap-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 flex flex-col gap-4">
               <div className="flex items-center gap-3">
                  <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDoGBketakh56o8o0A154dzi5y59E60sQnTaUUxSJnCXZDNJoYl_7I9VUf_VO7ra2P-5jOcbmquG7x8C3aqvoUzNPfYKVekzM_Io98O9LdkvhGF9O_YsrMRshzaVWWdTikmfIPKcYpjXWJP_tlZ8VIM-ubCMqOrbX6jitwl1Vzbf0qzU7syLUMFKJ2JdYaKO_0egf9-3PtngaQKZgKZUHa1WASu5WBZFTxOt4lMfzOhevZlcmmGnIswhPivWWOkoq-m81toBGI1tLax")'}}></div>
                  <div className="flex flex-col">
                     <h1 className="text-gray-900 dark:text-white text-base font-semibold">Carlos Andrade</h1>
                     <p className="text-gray-500 dark:text-gray-400 text-sm">SaaS Founder</p>
                  </div>
               </div>
               <hr className="border-gray-200 dark:border-gray-700" />
               <nav className="flex flex-col gap-1">
                 <SidebarLink icon="home" text="Home" />
                 <SidebarLink icon="work" text="Meus Projetos" />
                 <SidebarLink icon="mail" text="Mensagens" />
                 <SidebarLink icon="groups" text="Comunidade" active />
               </nav>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-3">Canais da Comunidade</h3>
                <div className="flex flex-col gap-1">
                    <ChannelItem name="#marketing" />
                    <ChannelItem name="#fintech" />
                    <ChannelItem name="#feedback-requests" active />
                    <ChannelItem name="#fundraising" />
                </div>
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Create Post */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex gap-3">
                    <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 shrink-0" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDTAVQyM9ggGNZVeSUSW5PLxCKtBY4Q4iPsj1aiGbcx9P5_ZiUrtx84si5akP9wfDLPSPjkTf5u0ZGBXeeqhGb4oGC06k_tCSbI49LtVwOnjaQwooQqT4WBcMkW2stqMGwNSJLQQYyVHabwEuIh0Urt0ttTo0Iaj3S1vCslxGUldVvFdsQlztGvBEanyqNABfhwN2sWRqpbpcXcjlmRzGvgb0tYV6Coo7CHNqNJ3btkv0BygR-4sAZOOkORWRQRh3L9flQNWZtIQcZ7")'}}></div>
                    <div className="flex-1">
                        <textarea className="w-full bg-transparent border-0 resize-none focus:ring-0 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400" placeholder="Compartilhe uma ideia ou faça uma pergunta..." rows={2}></textarea>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100 dark:border-gray-700">
                            <div className="flex gap-2">
                                <IconButton icon="attach_file" />
                                <IconButton icon="image" />
                                <IconButton icon="link" />
                            </div>
                            <button className="bg-primary text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-primary/90">Publicar</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Post 1 */}
            <PostCard 
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCTjOhS9clRHDbeg-Jl9MuTkKBDomwTVwI4R03riMMgBUugrGiSCCtqIBqfRvZ0LX7gowKH6a-tV93iV76VBIdSkSj-s8sSNBloPBot2cDwHkNdWDfTujjq_S85qD_rcHPy7rhAUCc_76juydLZjfoEm5Noik9DXkbnMsHxvTdESCG9ggW7vaLgoGNCleBrXz89iq7mD2RSRarXdgJmC65kbQJoQFs6pcrWYDV7BoontW-ruEFnyIF8Bk52YFOZtlk0Osp9YkgHw0MV"
                name="Ricardo Dias"
                time="5 min atrás"
                content="Como devo abordar minha estratégia de marketing inicial para um produto SaaS B2B? Procurando insights sobre táticas de baixo custo e alto impacto. #marketing #saas"
                likes={12}
                comments={3}
            />

            {/* Post 2 */}
            <PostCard 
                avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuBHqgn29yHAvb4sGzbrYUkqs_5ATZ97bUxcD-DtxStPTv3LRqEnujZ_hO_Gc6D8nb9_I0NaIY2vu9rqHerQuH8Tpy_1ezboDxRyYr-DsupUEvhu7CfCCpTcgn_5s8ks1XvGTIJ_GiSbR4KTVDYOMFtPzPSksYn4N9kORlBsoubEe9RiHQ4GRVBmxhBo84-m47l7mgnlET4r494XvDH_BkK6edcnUYBj4Lzsww1nbB7beQNm5W3wnJNdnZkT1hZ2upcFVdFIb1vLqZq7"
                name="Mariana Costa"
                time="1 hora atrás"
                content="Acabei de lançar nosso MVP no Product Hunt! É uma ferramenta para ajudar equipes remotas a colaborar melhor. Qualquer feedback seria incrível. Confira! #feedback-requests"
                image="https://lh3.googleusercontent.com/aida-public/AB6AXuAZXouZHR-Ji6X9q9mock6-WhJOQoudZFMh_BZHivaCeVbsTAVrVFP3akMVR6qGNlalGdzXr-jAyAkPmve1rxM5vb9vqQJj6yPwMSf8RtowmhfsnKW1z6P78yzFmMWK8S1kYudp7Mp3LnxNkOILxTJSTmUYRvz0tDMoM3XY5an-6TK73eXKmfFqGn0miBes2s7JjO-l-f3yGDIINRzF-lBK6Va56mzrdLdhYcjM1j5zM3k9OIklXHA-hBYRPT2lBiNy-yYZ3vbv1YF2"
                imageTitle="SyncUp - Better Team Collaboration"
                imageSub="syncup.com"
                likes={47}
                comments={15}
                isLiked
            />
        </div>

        {/* Sidebar Right */}
        <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-4 flex flex-col gap-6">
                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-4">Membros em Destaque</h3>
                    <div className="flex flex-col gap-4">
                        <MemberItem name="Ana Sousa" role="Marketing Expert" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCbQyOwr20YzB_NoIC3-L_kUtiPUPrtZspHg7E8u9jD5IkgyQ66r6w5ZyxtuHp6-m4_BQ1YmCmjRBlJQx0UHJFBLgUVn9UrTeVFDH8mQZ2MU2FcFqLkIV9XHfYwkwU0zrUArhSWC-3Opi_Ejzg_1l7TAKbhhDpFBsvfxVANP99JOcIkIg8U084QbKCCTMQPigofvdase0toKxYXFi5I_asqcA55sOmUusCq28mXy0mb840oBDcWxf1HZIfMPCVdOoQ1WSYcf9Q6QyBC" />
                        <MemberItem name="Bruno Fernandes" role="Investidor Anjo" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuB6a6UgvVZXEHmbJ_THjl2tGoXX9oqaXgvBtwD_ipf1i_g1VCbfUP3evovN5M88KEaWJjvPRk2ja3bv0rNk5qWNQ6kWdUKA88qbQQO37liSQiikgwzuUTtLI0FoyxqfoSTeJW3-iT4FU9uR8PpRysa-WzKOhvFXkdX5b5Q8rNrs38XWquBw3OsJjS0ulDXhCraj6tCdZXcZaYikZICbmcCWYIMjwWxG0ISMQiSQSEu0gQMXoJOqQm8EqbTYw2PlbLFHpwOVOHfxw3hx" />
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                     <h3 className="text-gray-900 dark:text-white font-semibold text-sm mb-4">Grupos Populares</h3>
                     <div className="flex flex-col gap-4">
                        <GroupItem name="Early-Stage Founders" members="1.2k membros" icon="rocket_launch" color="text-red-500 bg-red-500/10" />
                        <GroupItem name="Bootstrappers Brasil" members="845 membros" icon="potted_plant" color="text-green-500 bg-green-500/10" />
                     </div>
                </div>
            </div>
        </aside>

      </div>
    </div>
  );
};

const SidebarLink: React.FC<{icon: string; text: string; active?: boolean}> = ({ icon, text, active }) => (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg ${active ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
        <span className="material-symbols-outlined text-[20px]" style={{fontVariationSettings: active ? "'FILL' 1" : ""}}>{icon}</span>
        <span className={`text-sm font-medium ${active ? 'font-semibold' : ''}`}>{text}</span>
    </a>
);

const ChannelItem: React.FC<{name: string; active?: boolean}> = ({ name, active }) => (
    <a href="#" className={`flex items-center gap-3 px-3 py-2 rounded-lg ${active ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'}`}>
        <span className="text-sm font-medium">{name}</span>
    </a>
);

const IconButton: React.FC<{icon: string}> = ({ icon }) => (
    <button className="p-2 text-gray-500 hover:text-primary hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
        <span className="material-symbols-outlined text-lg">{icon}</span>
    </button>
);

const PostCard: React.FC<{
    avatar: string; 
    name: string; 
    time: string; 
    content: string; 
    image?: string;
    imageTitle?: string;
    imageSub?: string;
    likes: number; 
    comments: number; 
    isLiked?: boolean;
}> = ({ avatar, name, time, content, image, imageTitle, imageSub, likes, comments, isLiked }) => (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg">
        <div className="p-5 flex gap-4">
            <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full w-10 h-10 shrink-0" style={{backgroundImage: `url("${avatar}")`}}></div>
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-gray-900 dark:text-white font-semibold text-sm">{name}</span>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">{time}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line">{content}</p>
                
                {image && (
                    <div className="mt-3 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                        <img src={image} alt="post content" className="w-full h-auto object-cover" />
                        <div className="p-3 bg-gray-50 dark:bg-gray-800/50">
                            <p className="text-gray-800 dark:text-gray-200 font-semibold text-sm">{imageTitle}</p>
                            <p className="text-gray-500 dark:text-gray-400 text-xs">{imageSub}</p>
                        </div>
                    </div>
                )}
                
                <div className="flex items-center gap-6 mt-4">
                    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm">
                        <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>thumb_up</span>
                        <span>{likes}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-500 dark:text-gray-400 text-sm">
                        <span className="material-symbols-outlined text-lg" style={{fontVariationSettings: "'FILL' 1"}}>chat_bubble</span>
                        <span>{comments}</span>
                    </div>
                </div>
            </div>
        </div>
        <div className="flex border-t border-gray-200 dark:border-gray-700 px-4 py-1">
            <button className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-md transition-colors ${isLiked ? 'text-primary' : 'text-gray-600 dark:text-gray-300'}`}>
                <span className="material-symbols-outlined text-xl" style={{fontVariationSettings: isLiked ? "'FILL' 1" : ""}}>thumb_up</span>
                Curtir
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-md transition-colors">
                <span className="material-symbols-outlined text-xl">chat_bubble</span>
                Comentar
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2 text-sm font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-md transition-colors">
                <span className="material-symbols-outlined text-xl">share</span>
                Compartilhar
            </button>
        </div>
    </div>
);

const MemberItem: React.FC<{name: string; role: string; avatar: string}> = ({ name, role, avatar }) => (
    <div className="flex items-center gap-3">
        <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10" style={{backgroundImage: `url("${avatar}")`}}></div>
        <div className="flex-1">
            <p className="text-gray-800 dark:text-gray-200 text-sm font-semibold">{name}</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs">{role}</p>
        </div>
        <button className="text-primary border border-primary rounded-full px-3 py-1 text-xs font-semibold hover:bg-primary/5">Conectar</button>
    </div>
);

const GroupItem: React.FC<{name: string; members: string; icon: string; color: string}> = ({ name, members, icon, color }) => (
    <div className="flex items-center gap-3">
        <div className={`size-10 rounded-lg flex items-center justify-center ${color}`}>
            <span className="material-symbols-outlined">{icon}</span>
        </div>
        <div className="flex-1">
            <p className="text-gray-800 dark:text-gray-200 text-sm font-semibold">{name}</p>
            <p className="text-gray-500 dark:text-gray-400 text-xs">{members}</p>
        </div>
        <button className="text-gray-600 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-full px-3 py-1 text-xs font-semibold hover:bg-gray-100 dark:hover:bg-gray-700">Entrar</button>
    </div>
);

export default Community;