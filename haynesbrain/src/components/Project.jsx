function Project ({ repo, image }) {
    return (
        <a href={repo.html_url} target="_blank" rel="noreferrer" className="flex block p-6 pb-2 rounded-xl border border-purple-400/30 bg-zinc-900 text-white
transition-all duration-500 hover:-translate-y-1 hover:scale-[1.02]
hover:shadow-xl hover:shadow-purple-500/30"> 
            <div className="flex flex-col flex-1 pr-4">
                <h2 className="mt-0.5 text-current">{repo.name}</h2>
                <p className="text-sm pt-2">{repo.description}</p>
                <p className="text-xs text-left mt-auto pb-3 pt-5">Click to see on GitHub</p>
            </div>
            <img src={image} className="w-50 h-50 object-contain rounded-lg mb-4 hidden md:block" />            
        </a>
    );
}

export default Project;