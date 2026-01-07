import {MobileList} from "./components/MobileList.jsx";

export const App = () => {


    return (
        <div className="min-h-screen bg-gray-100">
            <header className="bg-blue-600 text-white p-4 text-center text-xl font-bold">
                Mobile Devices
            </header>
            <div className="max-w-[1200px] mx-auto  text-center">
                <MobileList />
            </div>
        </div>
    );
};