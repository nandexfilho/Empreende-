import React from 'react';

const Profile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2">Configurações de Perfil</h1>
        <p className="text-gray-600 dark:text-gray-400">Gerencie suas informações pessoais, preferências e configurações da conta.</p>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        {/* Header with Photo */}
        <div className="flex flex-col sm:flex-row items-center gap-6 border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
           <div className="w-24 h-24 rounded-full bg-cover bg-center" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1CF2Xl18cssmlmvRb7vWk6slR1OgDsWrNWHEdUJFhV8K4hMdgySFAalvIY9QnpsTPt07pVlmdYHjPg3qjATiiG-d65fTrEy7rlHtbXoG8N756YJTm436uiecfzuYtT9nmNNRGhofQp_J84xJpG5TwZhHzKC_QJu_CsyhSKRwxhQkUM_JkE643EyGz8fV64TytyPSGxbM4b3DdVn4HxdsLZEU3aUAhD7K8GeyT4UOT8i7yz2Y5TQ0EIlqWc_sIp-214MDKydElAb03")'}}></div>
           <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Sua Foto de Perfil</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">PNG, JPG ou GIF. Tamanho máximo de 5MB.</p>
           </div>
           <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
              Carregar foto
           </button>
        </div>

        {/* Form */}
        <div>
           <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Informações Pessoais</h2>
           <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome Completo</label>
                 <input type="text" defaultValue="Ana Souza" className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">E-mail</label>
                 <input type="email" defaultValue="ana.souza@example.com" disabled className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Telefone</label>
                 <input type="tel" placeholder="(XX) XXXXX-XXXX" className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary" />
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Perfil do LinkedIn</label>
                 <input type="url" placeholder="https://linkedin.com/in/..." className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary" />
              </div>
              <div className="md:col-span-2">
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio</label>
                 <textarea rows={3} placeholder="Fale um pouco sobre você..." className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary"></textarea>
              </div>
              <div className="md:col-span-2">
                 <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Área de Atuação</label>
                 <select className="w-full rounded-lg border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-primary focus:border-primary">
                    <option>Tecnologia</option>
                    <option>Marketing</option>
                    <option>Finanças</option>
                    <option>Vendas</option>
                 </select>
              </div>
           </form>
        </div>

        {/* Footer Actions */}
        <div className="flex justify-end gap-3 mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg text-sm font-bold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">Cancelar</button>
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-colors">Salvar Alterações</button>
        </div>
      </div>
    </div>
  );
};

export default Profile;