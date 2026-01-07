export const MobileCard = ({mobile}) => {


    return (
        <div className="border rounded-xl p-4 shadow-md bg-white">
            <h2 className="text-xl font-semibold mb-2">{mobile.name}</h2>

            {mobile.specs ? (
                <ul className="text-sm text-gray-700 space-y-1">
                    {Object.entries(mobile.specs).map(([key, value]) => {
                        const formattedKey = key
                            .replace(/_/g, " ")
                            .replace(/\b\w/g, c => c.toUpperCase())
                        ;
                        return (
                            <li key={key}>
                                <span className="font-medium">{formattedKey}:</span> {String(value)}
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <p className="text-gray-500 text-sm italic">No additional data</p>
            )}
        </div>
    );
};