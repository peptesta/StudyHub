export default function Footer() {
    return(
        <footer className="bg-blue-900 py-8 text-center text-sm text-white">
            <p>&copy; {new Date().getFullYear()} StudyHub. Tutti i diritti riservati.</p>
            <div className="flex justify-center mt-2 space-x-4">
                <a href="#" className="hover:underline">Chi siamo</a>
                <a href="#" className="hover:underline">Contatti</a>
                <a href="#" className="hover:underline">Privacy</a>
            </div>
        </footer>
    );
}