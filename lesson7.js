
class Project {
  #id; 
  static totalProjects = 0; 

  title;
  year;
  techStack;

  constructor(id, title, year, techStack) {
    this.#id = id;
    this.title = title;
    this.year = year;
    this.techStack = techStack;
    Project.totalProjects++; 
  }


  getId() {
    return this.#id;
  }

 
  display() {
    console.log(`[${this.year}] ${this.title} - Tools: ${this.techStack.join(", ")}`);
  }

  static getTotalCount() {
    return Project.totalProjects;
  }
}


class WebProject extends Project {
  liveUrl;

  constructor(id, title, year, techStack, liveUrl) {
    super(id, title, year, techStack); 
    this.liveUrl = liveUrl;
  }

  
  display() {
    console.log(`[Web] ${this.title} (${this.year}) | Tech: ${this.techStack.join(", ")} | Link: ${this.liveUrl}`);
  }
}


class MediaProject extends Project {
  duration;

  constructor(id, title, year, techStack, duration) {
    super(id, title, year, techStack);
    this.duration = duration;
  }


  display() {
    console.log(`[Media] ${this.title} (${this.year}) | Software: ${this.techStack.join(", ")} | Duration: ${this.duration}`);
  }
}


const myWeb = new WebProject(1, "Portfolio Website", 2026, ["HTML", "CSS", "JS"], "https://myportfolio.com");
const myVideo = new MediaProject(2, "Interactive Short Film", 2026, ["Premiere", "After Effects"], "03:15");

myWeb.display();
myVideo.display();

console.log("Web project ID:", myWeb.getId()); 

console.log("Total projects:", Project.getTotalCount()); 