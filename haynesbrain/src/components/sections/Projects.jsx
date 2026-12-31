import { useState, useEffect } from "react";
import Project from "../Project";
import crosswire from "../../assets/crosswire.png";
import truthcheck from "../../assets/truthcheck.png";
import rpn from "../../assets/rpn.png";
import gardenplanner from "../../assets/gardenplanner.png";
import portfolio from "../../assets/portfolio.png";
import imstat from "../../assets/imstat.png";
import dronex from "../../assets/dronex.png";

const CACHE_KEY = "github-repos";
const ONE_HOUR = 60 * 60 * 1000;

// One request for every public repo, cached because GitHub only allows
// 60 unauthenticated requests per hour per IP address.
async function getRepos () {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.savedAt < ONE_HOUR) {
        return cached.data;
    }

    const response = await fetch("https://api.github.com/users/HaynesJackson/repos?per_page=100");
    if (!response.ok) {
        if (cached) return cached.data; // old data beats an error
        throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    localStorage.setItem(CACHE_KEY, JSON.stringify({ data, savedAt: Date.now() }));
    return data;
}

function Projects () {
    const [githubRepos, setGithubRepos] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        getRepos()
        .then(setGithubRepos)
        .catch(err => setError(err.message));
    }, []);

    const repos = [
        { repoName: "CrossWire", image: crosswire},
        { repoName: "IMStat", image: imstat},
        { repoName: "DroneX", image: dronex},
        { repoName: "TruthCheck", image: truthcheck},
        { repoName: "Garden-Planner", image: gardenplanner},
        { repoName: "RPN-Calculator", image: rpn},
        { repoName: "haynesbrain", image: portfolio}
        ];
    return (
        <div className="fade-down">
            <h2 className="pt-15 px-10 md:px-15">Projects</h2>
            {error && <p className="px-10 md:px-15 pt-5">Couldn't load projects... {error}</p>}
            {!error && !githubRepos && <p className="px-10 md:px-15 pt-5">Loading...</p>}
            <div className="grid grid-cols-1 md:overflow-hidden md:grid-cols-2 gap-6 p-6 md:p-10">
                {githubRepos && repos.map(({ repoName, image }) => {
                    const repo = githubRepos.find(r => r.name === repoName);
                    return repo && <Project key={repoName} repo={repo} image={image} />;
                })}
            </div>
        </div>
    );
};

export default Projects;