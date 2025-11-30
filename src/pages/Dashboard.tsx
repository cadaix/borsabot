import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-primary p-6">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8 flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-accent">BorsaBot Dashboard</h1>
                        <p className="text-gray-400 mt-2">BIST Algoritmik İşlem Platformu</p>
                    </div>
                    <button
                        onClick={() => navigate('/settings')}
                        className="btn bg-secondary border border-gray-700 hover:border-accent"
                    >
                        ⚙️ Ayarlar
                    </button>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {/* Stats Cards */}
                    <div className="bg-secondary p-6 rounded-lg border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Toplam İşlem</h3>
                        <p className="text-3xl font-bold text-white mt-2">0</p>
                    </div>
                    <div className="bg-secondary p-6 rounded-lg border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Aktif Stratejiler</h3>
                        <p className="text-3xl font-bold text-success mt-2">0</p>
                    </div>
                    <div className="bg-secondary p-6 rounded-lg border border-gray-800">
                        <h3 className="text-gray-400 text-sm">Günlük Kar/Zarar</h3>
                        <p className="text-3xl font-bold text-accent mt-2">₺0.00</p>
                    </div>
                </div>

                <div className="bg-secondary p-6 rounded-lg border border-gray-800">
                    <h2 className="text-xl font-bold text-white mb-4">Son İşlemler</h2>
                    <div className="text-gray-400 text-center py-8">
                        Henüz işlem bulunmuyor
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
