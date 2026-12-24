
import { useEffect, useRef, useState } from "react";
import "./Profile.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import {
  Camera, MapPin, Briefcase, GraduationCap, Edit, Share2,
  MoreHorizontal, FileText, Users, FolderKanban, Star,
  Info, Activity, Lightbulb, Mail, Plus, X, Save,
  Trash2, ImagePlus, Globe, Award, Languages, ExternalLink,
  Pencil,
} from "lucide-react";

const PROFILE_KEY = "friendshub_profile";
const DB_NAME = "FriendsHubDB";
const STORE_NAME = "profileImages";

const defaultProfile = {
  name: "bayisa worku",
  username: "bayo",
  bio: "Building connections, sharing ideas, and growing together.",
  location: "Ethiopia",
  profession: "Learning",
  education: "Haramaya University",
  email: "",
  website: "https://bayisaworku515-png.github.io/FriendsHub/",
  skills: [],
  languages: [],
  experience: [],
  educationHistory: [],
  certifications: [],
  projects: [],
};

const tabs = [
  { id: "about", label: "About", icon: Info },
  { id: "activity", label: "Activity", icon: Activity },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Skills", icon: Lightbulb },
  { id: "connections", label: "Connections", icon: Users },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certifications", label: "Certifications", icon: Award },
];

function openImageDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);

    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) {
        request.result.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function imageDatabaseAction(action, key, file) {
  const database = await openImageDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(
      STORE_NAME,
      action === "get" ? "readonly" : "readwrite"
    );

    const store = transaction.objectStore(STORE_NAME);

    const request =
      action === "get"
        ? store.get(key)
        : action === "delete"
          ? store.delete(key)
          : store.put(file, key);

    request.onsuccess = () => {
      if (action === "get") {
        resolve(request.result || null);
      }
    };

    transaction.oncomplete = () => {
      database.close();

      if (action !== "get") {
        resolve(true);
      }
    };

    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
}

function readProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);

    return saved
      ? { ...defaultProfile, ...JSON.parse(saved) }
      : defaultProfile;
  } catch {
    return defaultProfile;
  }
}

function Profile() {
  const [profile, setProfile] = useState(readProfile);
  const [profileFriends, setProfileFriends] = useState(() => {
    try {
      const friends = JSON.parse(localStorage.getItem("friendsHubFriends") || "[]");
      return Array.isArray(friends) ? friends : [];
    } catch {
      return [];
    }
  });

  const [friendCount, setFriendCount] = useState(() => {
    try {
      const friends = JSON.parse(localStorage.getItem("friendsHubFriends") || "[]");
      return Array.isArray(friends) ? friends.length : 0;
    } catch {
      return 0;
    }
  });
  const [activityPosts, setActivityPosts] = useState(() => {
    try {
      const posts = JSON.parse(localStorage.getItem("friendshub-posts") || "[]");
      return Array.isArray(posts) ? posts : [];
    } catch {
      return [];
    }
  });

  const [postCount, setPostCount] = useState(() => {
    try {
      const posts = JSON.parse(localStorage.getItem("friendshub-posts") || "[]");
      return Array.isArray(posts) ? posts.length : 0;
    } catch {
      return 0;
    }
  });
  const [draft, setDraft] = useState(readProfile);
  const [activeTab, setActiveTab] = useState("about");
  const [isEditing, setIsEditing] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [skillFormOpen, setSkillFormOpen] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [editingSkill, setEditingSkill] = useState(null);
  const [confirmingSkillRemoval, setConfirmingSkillRemoval] = useState(null);

  const [experienceFormOpen, setExperienceFormOpen] = useState(false);
  const [experienceInput, setExperienceInput] = useState({
    role: "",
    organization: "",
    duration: "",
  });
  const [editingExperience, setEditingExperience] = useState(null);
  const [confirmingExperienceRemoval, setConfirmingExperienceRemoval] = useState(null);

  const [educationFormOpen, setEducationFormOpen] = useState(false);
  const [educationInput, setEducationInput] = useState({
    school: "",
    degree: "",
    duration: "",
  });
  const [editingEducation, setEditingEducation] = useState(null);
  const [confirmingEducationRemoval, setConfirmingEducationRemoval] = useState(null);

  const [projectFormOpen, setProjectFormOpen] = useState(false);
  const [projectInput, setProjectInput] = useState({
    title: "",
    description: "",
    technologyStack: "",
    projectLink: "",
  });
  const [editingProject, setEditingProject] = useState(null);
  const [confirmingProjectRemoval, setConfirmingProjectRemoval] = useState(null);

  const [profileImage, setProfileImage] = useState("");
  const [coverImage, setCoverImage] = useState("");

  useEffect(() => {
    const updatePostCount = () => {
      try {
        const posts = JSON.parse(localStorage.getItem("friendshub-posts") || "[]");
        setPostCount(Array.isArray(posts) ? posts.length : 0);
      } catch {
        setPostCount(0);
      }
    };

    window.addEventListener("storage", updatePostCount);
    return () => window.removeEventListener("storage", updatePostCount);
  }, []);

  useEffect(() => {
    const updateFriendCount = () => {
      try {
        const friends = JSON.parse(localStorage.getItem("friendsHubFriends") || "[]");
        const validFriends = Array.isArray(friends) ? friends : [];
        setProfileFriends(validFriends);
        setFriendCount(validFriends.length);
      } catch {
        setProfileFriends([]);
        setFriendCount(0);
      }
    };

    window.addEventListener("storage", updateFriendCount);
    return () => window.removeEventListener("storage", updateFriendCount);
  }, []);

  useEffect(() => {
    const updateActivityPosts = () => {
      try {
        const posts = JSON.parse(localStorage.getItem("friendshub-posts") || "[]");
        setActivityPosts(Array.isArray(posts) ? posts : []);
      } catch {
        setActivityPosts([]);
      }
    };

    window.addEventListener("storage", updateActivityPosts);
    return () => window.removeEventListener("storage", updateActivityPosts);
  }, []);

  const profileInput = useRef(null);
  const coverInput = useRef(null);

  useEffect(() => {
    let profileUrl = "";
    let coverUrl = "";
    let cancelled = false;

    async function loadImages() {
      try {
        const [avatar, cover] = await Promise.all([
          imageDatabaseAction("get", "profileImage"),
          imageDatabaseAction("get", "coverImage"),
        ]);

        if (cancelled) return;

        if (avatar) {
          profileUrl = URL.createObjectURL(avatar);
          setProfileImage(profileUrl);
        }

        if (cover) {
          coverUrl = URL.createObjectURL(cover);
          setCoverImage(coverUrl);
        }
      } catch {
        setMessage("Could not load saved images.");
      }
    }

    loadImages();

    return () => {
      cancelled = true;

      if (profileUrl) URL.revokeObjectURL(profileUrl);
      if (coverUrl) URL.revokeObjectURL(coverUrl);
    };
  }, []);

  const saveProfile = (updated) => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    setProfile(updated);
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  // OPEN EDITOR
  const openEditor = () => {
    setDraft({ ...profile });
    setErrors({});
    setIsEditing(true);
  };

  // CLOSE EDITOR AND DISCARD UNSAVED CHANGES
  const closeEditor = () => {
    setDraft({ ...profile });
    setErrors({});
    setIsEditing(false);
  };

  // UPDATE PROFILE FORM
  const changeDraft = (event) => {
    const { name, value } = event.target;

    setDraft((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  // PROFESSIONAL FORM VALIDATION
  const validate = () => {
    const nextErrors = {};

    const name = draft.name.trim();
    const username = draft.username.trim();
    const location = draft.location.trim();
    const profession = draft.profession.trim();
    const education = draft.education.trim();
    const email = draft.email.trim();
    const website = draft.website.trim();
    const bio = draft.bio.trim();

    // FULL NAME
    if (!name) {
      nextErrors.name = "Full name is required.";
    } else if (name.length < 2) {
      nextErrors.name =
        "Name must contain at least 2 characters.";
    } else if (!/^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/.test(name)) {
      nextErrors.name =
        "Use letters, spaces, hyphens or apostrophes only.";
    }

    // USERNAME
    if (!username) {
      nextErrors.username = "Username is required.";
    } else if (!/^[A-Za-z0-9_.]{3,20}$/.test(username)) {
      nextErrors.username =
        "Use 3–20 characters: letters, numbers, dots or underscores.";
    }

    // LOCATION
    if (
      location &&
      !/^[A-Za-z0-9À-ÿ\s,.'-]+$/.test(location)
    ) {
      nextErrors.location =
        "Enter a valid city, region or country.";
    }

    // PROFESSION
    if (
      profession &&
      !/^[A-Za-zÀ-ÿ\s&'-]+$/.test(profession)
    ) {
      nextErrors.profession =
        "Use letters, spaces, hyphens or & only.";
    }

    // EDUCATION
    if (
      education &&
      !/^[A-Za-z0-9À-ÿ\s.,&'()-]+$/.test(education)
    ) {
      nextErrors.education =
        "Enter a valid school, university or qualification.";
    }

    // EMAIL
    if (
      email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
    ) {
      nextErrors.email = "Enter a valid email address.";
    }

    // WEBSITE
    if (website) {
      try {
        const url = new URL(
          /^https?:\/\//i.test(website)
            ? website
            : `https://${website}`
        );

        if (
          !["http:", "https:"].includes(url.protocol) ||
          !url.hostname.includes(".") ||
          url.hostname.includes(" ")
        ) {
          nextErrors.website = "Enter a valid website URL.";
        }
      } catch {
        nextErrors.website = "Enter a valid website URL.";
      }
    }

    // BIOGRAPHY
    if (bio.length > 300) {
      nextErrors.bio =
        "Biography must be 300 characters or fewer.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  // SAVE PROFILE
  const handleSave = (event) => {
    event.preventDefault();

    if (isSaving) return;

    if (!validate()) return;

    setIsSaving(true);

    try {
      const updated = {
        ...draft,
        name: draft.name.trim(),
        username: draft.username.trim(),
        location: draft.location.trim(),
        profession: draft.profession.trim(),
        education: draft.education.trim(),
        email: draft.email.trim(),
        website: draft.website.trim(),
        bio: draft.bio.trim(),
      };

      saveProfile(updated);
      setDraft(updated);
      setIsEditing(false);
      setMessage("Your profile has been saved.");
    } catch {
      setMessage("Unable to save your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  // PROFILE AND COVER IMAGE UPLOAD
  const handleImage = async (event, type) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setMessage("Choose a JPG, PNG, or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage("Image size must be 5 MB or less.");
      event.target.value = "";
      return;
    }

    try {
      const key =
        type === "profile" ? "profileImage" : "coverImage";

      await imageDatabaseAction("put", key, file);

      const url = URL.createObjectURL(file);

      if (type === "profile") {
        setProfileImage((old) => {
          if (old) URL.revokeObjectURL(old);
          return url;
        });
      } else {
        setCoverImage((old) => {
          if (old) URL.revokeObjectURL(old);
          return url;
        });
      }

      setMessage(
        `${type === "profile" ? "Profile" : "Cover"} image updated.`
      );
    } catch {
      setMessage("Image could not be saved.");
    }

    event.target.value = "";
  };

  // REMOVE PROFILE OR COVER IMAGE
  const removeImage = async (type) => {
    const confirmed = window.confirm(
      `Remove your ${type} image?`
    );

    if (!confirmed) return;

    try {
      const key =
        type === "profile" ? "profileImage" : "coverImage";

      await imageDatabaseAction("delete", key);

      if (type === "profile") {
        setProfileImage((old) => {
          if (old) URL.revokeObjectURL(old);
          return "";
        });
      } else {
        setCoverImage((old) => {
          if (old) URL.revokeObjectURL(old);
          return "";
        });
      }

      setMessage(
        `${type === "profile" ? "Profile" : "Cover"} image removed.`
      );
    } catch {
      setMessage("Could not remove the image.");
    }
  };

  // SHARE PROFILE
  const shareProfile = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${profile.name} | FriendsHub`,
          text: `View ${profile.name}'s FriendsHub profile.`,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Profile link copied to clipboard.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        setMessage("Unable to share profile.");
      }
    }
  };

  // ADD LIST ITEM
  const addListItem = (field, title, fields) => {
    const values = {};

    for (const fieldName of fields) {
      const value = window.prompt(`Enter ${fieldName}:`);

      if (value === null) return;

      if (!value.trim()) {
        setMessage(`${fieldName} cannot be empty.`);
        return;
      }

      values[fieldName.toLowerCase().replaceAll(" ", "")] =
        value.trim();
    }

    const item = {
      id: crypto.randomUUID(),
      ...values,
    };

    saveProfile({
      ...profile,
      [field]: [...profile[field], item],
    });

    setMessage(`${title} added.`);
  };

  // EDIT LIST ITEM
  const editListItem = (field, item, title, fields) => {
    const updated = { ...item };

    for (const fieldName of fields) {
      const key = fieldName.toLowerCase().replaceAll(" ", "");

      const value = window.prompt(
        `Edit ${fieldName}:`,
        item[key] || ""
      );

      if (value === null) return;

      updated[key] = value.trim();
    }

    saveProfile({
      ...profile,
      [field]: profile[field].map((entry) =>
        entry.id === item.id ? updated : entry
      ),
    });

    setMessage(`${title} updated.`);
  };

  // DELETE LIST ITEM
  const deleteListItem = (field, item, title) => {
    if (!window.confirm(`Delete this ${title.toLowerCase()}?`)) {
      return;
    }

    saveProfile({
      ...profile,
      [field]: profile[field].filter(
        (entry) => entry.id !== item.id
      ),
    });

    setMessage(`${title} deleted.`);
  };

  // OPEN SKILLS MANAGER
  const addSkill = () => {
    setActiveTab("skills");
    setEditingSkill(null);
    setSkillInput("");
    setSkillFormOpen(true);
    setConfirmingSkillRemoval(null);
  };

  // EDIT SKILL
  const editSkill = (skill) => {
    setEditingSkill(skill);
    setSkillInput(skill);
    setSkillFormOpen(true);
    setConfirmingSkillRemoval(null);
  };

  // SAVE SKILL
  const saveSkill = (event) => {
    event.preventDefault();

    const value = skillInput.trim();

    if (!value) {
      setMessage("Please enter a skill.");
      return;
    }

    const duplicate = profile.skills.some(
      (skill) =>
        skill.toLowerCase() === value.toLowerCase() &&
        skill !== editingSkill
    );

    if (duplicate) {
      setMessage("That skill already exists.");
      return;
    }

    const updatedSkills = editingSkill
      ? profile.skills.map((skill) =>
          skill === editingSkill ? value : skill
        )
      : [...profile.skills, value];

    saveProfile({
      ...profile,
      skills: updatedSkills,
    });

    setSkillInput("");
    setEditingSkill(null);
    setSkillFormOpen(false);
    setMessage(editingSkill ? "Skill updated." : "Skill added.");
  };

  // CANCEL SKILL FORM
  const cancelSkillForm = () => {
    setSkillFormOpen(false);
    setSkillInput("");
    setEditingSkill(null);
  };

  // REMOVE SKILL
  const removeSkill = (skill) => {
    saveProfile({
      ...profile,
      skills: profile.skills.filter((item) => item !== skill),
    });

    setConfirmingSkillRemoval(null);
    setMessage("Skill removed.");
  };

  // OPEN EXPERIENCE FORM
  const addExperience = () => {
    setActiveTab("experience");
    setEditingExperience(null);
    setExperienceInput({ role: "", organization: "", duration: "" });
    setExperienceFormOpen(true);
    setConfirmingExperienceRemoval(null);
  };

  // EDIT EXPERIENCE
  const editExperience = (item) => {
    setEditingExperience(item.id);
    setExperienceInput({
      role: item.role || "",
      organization: item.organization || "",
      duration: item.duration || "",
    });
    setExperienceFormOpen(true);
    setConfirmingExperienceRemoval(null);
  };

  // SAVE EXPERIENCE
  const saveExperience = (event) => {
    event.preventDefault();

    const values = {
      role: experienceInput.role.trim(),
      organization: experienceInput.organization.trim(),
      duration: experienceInput.duration.trim(),
    };

    if (!values.role || !values.organization || !values.duration) {
      setMessage("Please complete all Experience fields.");
      return;
    }

    const experiences = profile.experience || [];

    const duplicate = experiences.some(
      (item) =>
        item.id !== editingExperience &&
        item.role.toLowerCase() === values.role.toLowerCase() &&
        item.organization.toLowerCase() === values.organization.toLowerCase() &&
        item.duration.toLowerCase() === values.duration.toLowerCase()
    );

    if (duplicate) {
      setMessage("This experience entry already exists.");
      return;
    }

    const updatedExperiences = editingExperience
      ? experiences.map((item) =>
          item.id === editingExperience ? { ...item, ...values } : item
        )
      : [...experiences, { id: crypto.randomUUID(), ...values }];

    saveProfile({
      ...profile,
      experience: updatedExperiences,
    });

    setExperienceInput({ role: "", organization: "", duration: "" });
    setEditingExperience(null);
    setExperienceFormOpen(false);
    setMessage(editingExperience ? "Experience updated." : "Experience added.");
  };

  // CANCEL EXPERIENCE FORM
  const cancelExperienceForm = () => {
    setExperienceFormOpen(false);
    setEditingExperience(null);
    setExperienceInput({ role: "", organization: "", duration: "" });
  };

  // REMOVE EXPERIENCE
  const removeExperience = (id) => {
    saveProfile({
      ...profile,
      experience: (profile.experience || []).filter((item) => item.id !== id),
    });

    setConfirmingExperienceRemoval(null);
    setMessage("Experience removed.");
  };

  // OPEN EDUCATION FORM
  const addEducation = () => {
    setActiveTab("education");
    setEditingEducation(null);
    setEducationInput({ school: "", degree: "", duration: "" });
    setEducationFormOpen(true);
    setConfirmingEducationRemoval(null);
  };

  // EDIT EDUCATION
  const editEducation = (item) => {
    setEditingEducation(item.id);
    setEducationInput({
      school: item.school || "",
      degree: item.degree || "",
      duration: item.duration || "",
    });
    setEducationFormOpen(true);
    setConfirmingEducationRemoval(null);
  };

  // SAVE EDUCATION
  const saveEducation = (event) => {
    event.preventDefault();

    const values = {
      school: educationInput.school.trim(),
      degree: educationInput.degree.trim(),
      duration: educationInput.duration.trim(),
    };

    if (!values.school || !values.degree || !values.duration) {
      setMessage("Please complete all Education fields.");
      return;
    }

    const educationRecords = profile.educationHistory || [];

    const duplicate = educationRecords.some(
      (item) =>
        item.id !== editingEducation &&
        item.school.toLowerCase() === values.school.toLowerCase() &&
        item.degree.toLowerCase() === values.degree.toLowerCase() &&
        item.duration.toLowerCase() === values.duration.toLowerCase()
    );

    if (duplicate) {
      setMessage("This education entry already exists.");
      return;
    }

    const updatedEducation = editingEducation
      ? educationRecords.map((item) =>
          item.id === editingEducation ? { ...item, ...values } : item
        )
      : [...educationRecords, { id: crypto.randomUUID(), ...values }];

    saveProfile({
      ...profile,
      educationHistory: updatedEducation,
    });

    setEducationInput({ school: "", degree: "", duration: "" });
    setEditingEducation(null);
    setEducationFormOpen(false);
    setMessage(editingEducation ? "Education updated." : "Education added.");
  };

  // CANCEL EDUCATION FORM
  const cancelEducationForm = () => {
    setEducationFormOpen(false);
    setEditingEducation(null);
    setEducationInput({ school: "", degree: "", duration: "" });
  };

  // REMOVE EDUCATION
  const removeEducation = (id) => {
    saveProfile({
      ...profile,
      educationHistory: (profile.educationHistory || []).filter(
        (item) => item.id !== id
      ),
    });

    setConfirmingEducationRemoval(null);
    setMessage("Education removed.");
  };

  // OPEN PROJECT FORM
  const addProject = () => {
    setActiveTab("projects");
    setEditingProject(null);
    setProjectInput({
      title: "",
      description: "",
      technologyStack: "",
      projectLink: "",
    });
    setProjectFormOpen(true);
    setConfirmingProjectRemoval(null);
  };

  // EDIT PROJECT
  const editProject = (project) => {
    setEditingProject(project.id);
    setProjectInput({
      title: project.title || "",
      description: project.description || "",
      technologyStack: project.technologyStack || "",
      projectLink: project.projectLink || "",
    });
    setProjectFormOpen(true);
    setConfirmingProjectRemoval(null);
  };

  // SAVE PROJECT
  const saveProject = (event) => {
    event.preventDefault();

    const values = {
      title: projectInput.title.trim(),
      description: projectInput.description.trim(),
      technologyStack: projectInput.technologyStack.trim(),
      projectLink: projectInput.projectLink.trim(),
    };

    if (!values.title || !values.description || !values.technologyStack) {
      setMessage("Please complete the project title, description and technology stack.");
      return;
    }

    if (
      values.projectLink &&
      !/^https?:\/\//i.test(values.projectLink) &&
      !/^[\w.-]+\.[a-z]{2,}/i.test(values.projectLink)
    ) {
      setMessage("Please enter a valid project link.");
      return;
    }

    const projects = profile.projects || [];

    const duplicate = projects.some(
      (project) =>
        project.id !== editingProject &&
        project.title.trim().toLowerCase() === values.title.toLowerCase()
    );

    if (duplicate) {
      setMessage("A project with this title already exists.");
      return;
    }

    const updatedProjects = editingProject
      ? projects.map((project) =>
          project.id === editingProject ? { ...project, ...values } : project
        )
      : [...projects, { id: crypto.randomUUID(), ...values }];

    saveProfile({
      ...profile,
      projects: updatedProjects,
    });

    setProjectInput({
      title: "",
      description: "",
      technologyStack: "",
      projectLink: "",
    });
    setEditingProject(null);
    setProjectFormOpen(false);
    setMessage(editingProject ? "Project updated." : "Project added.");
  };

  // CANCEL PROJECT FORM
  const cancelProjectForm = () => {
    setProjectFormOpen(false);
    setEditingProject(null);
    setProjectInput({
      title: "",
      description: "",
      technologyStack: "",
      projectLink: "",
    });
  };

  // REMOVE PROJECT
  const removeProject = (id) => {
    saveProfile({
      ...profile,
      projects: (profile.projects || []).filter(
        (project) => project.id !== id
      ),
    });

    setConfirmingProjectRemoval(null);
    setMessage("Project removed.");
  };

  // PROFILE COMPLETION
  const completionItems = [
    profile.name,
    profile.username,
    profile.bio,
    profile.location,
    profile.profession,
    profile.education,
    profile.email,
    profileImage,
    coverImage,
    profile.skills.length,
  ];

  const completion = Math.round(
    (completionItems.filter((value) => Boolean(value)).length /
      completionItems.length) *
      100
  );

  // EMPTY STATE
  const renderEmpty = (icon, title, description, action) => {
    const Icon = icon;

    return (
      <div className="profile-empty">
        <Icon size={34} />
        <h3>{title}</h3>
        <p>{description}</p>
        {action}
      </div>
    );
  };

  // REUSABLE LIST
  const renderList = (field, title, icon, fields) => {
    const Icon = icon;
    const items = profile[field] || [];

    return (
      <section className="profile-section-card">
        <div className="profile-section-heading">
          <div>
            <Icon size={19} />
            <h2>{title}</h2>
          </div>

          <button
            type="button"
            className="icon-action"
            aria-label={`Add ${title}`}
            onClick={() => addListItem(field, title, fields)}
          >
            <Plus size={19} />
          </button>
        </div>

        {items.length === 0
          ? renderEmpty(
              icon,
              `No ${title.toLowerCase()} added`,
              `Add your ${title.toLowerCase()} to complete your profile.`
            )
          : items.map((item) => (
              <article className="profile-list-item" key={item.id}>
                <div className="profile-list-icon">
                  <Icon size={19} />
                </div>

                <div className="profile-list-copy">
                  <h3>
                    {item.title ||
                      item.organization ||
                      item.school ||
                      item.name ||
                      item.role ||
                      item.certification ||
                      Object.values(item).find(
                        (value) => typeof value === "string"
                      )}
                  </h3>

                  <p>
                    {Object.entries(item)
                      .filter(
                        ([key, value]) =>
                          key !== "id" &&
                          key !== "title" &&
                          typeof value === "string"
                      )
                      .map(([, value]) => value)
                      .join(" · ")}
                  </p>
                </div>

                <div className="profile-list-actions">
                  <button
                    type="button"
                    aria-label={`Edit ${title}`}
                    onClick={() =>
                      editListItem(field, item, title, fields)
                    }
                  >
                    <Pencil size={15} />
                  </button>

                  <button
                    type="button"
                    aria-label={`Delete ${title}`}
                    onClick={() =>
                      deleteListItem(field, item, title)
                    }
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
      </section>
    );
  };

  // PROJECTS
  const renderProjects = () => (
    <section className="profile-section-card profile-project-manager">
      <div className="profile-section-heading">
        <div>
          <FolderKanban size={19} />
          <h2>Featured Projects</h2>
        </div>

        <button
          className="gold-action"
          type="button"
          onClick={addProject}
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      {projectFormOpen && (
        <form className="profile-project-form" onSubmit={saveProject}>
          <h3>{editingProject ? "Edit Project" : "Add Project"}</h3>

          <label htmlFor="project-title">Project Title</label>
          <input
            id="project-title"
            value={projectInput.title}
            onChange={(event) =>
              setProjectInput({ ...projectInput, title: event.target.value })
            }
            placeholder="e.g. FriendsHub"
            required
          />

          <label htmlFor="project-description">Description</label>
          <textarea
            id="project-description"
            value={projectInput.description}
            onChange={(event) =>
              setProjectInput({
                ...projectInput,
                description: event.target.value,
              })
            }
            placeholder="Describe what your project does"
            rows={4}
            required
          />

          <label htmlFor="project-technology">Technology Stack</label>
          <input
            id="project-technology"
            value={projectInput.technologyStack}
            onChange={(event) =>
              setProjectInput({
                ...projectInput,
                technologyStack: event.target.value,
              })
            }
            placeholder="e.g. React, JavaScript, CSS"
            required
          />

          <label htmlFor="project-link">Project Link (optional)</label>
          <input
            id="project-link"
            type="text"
            value={projectInput.projectLink}
            onChange={(event) =>
              setProjectInput({
                ...projectInput,
                projectLink: event.target.value,
              })
            }
            placeholder="https://example.com"
          />

          <div className="profile-project-form-actions">
            <button type="submit" className="gold-action">
              {editingProject ? "Save Changes" : "Save Project"}
            </button>
            <button
              type="button"
              className="profile-project-cancel"
              onClick={cancelProjectForm}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {(profile.projects || []).length === 0 ? (
        renderEmpty(
          ImagePlus,
          "No featured projects yet",
          "Showcase projects you have worked on by adding your first project."
        )
      ) : (
        <div className="profile-project-grid">
          {(profile.projects || []).map((project) => (
            <article className="profile-project-card" key={project.id}>
              <div className="project-card-icon">
                <FolderKanban size={27} />
              </div>

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <span className="project-tech">
                {project.technologyStack}
              </span>

              {project.projectLink && (
                <a
                  href={
                    /^https?:\/\//i.test(project.projectLink)
                      ? project.projectLink
                      : `https://${project.projectLink}`
                  }
                  target="_blank"
                  rel="noreferrer"
                >
                  View project <ExternalLink size={14} />
                </a>
              )}

              <div className="profile-list-actions">
                <button
                  type="button"
                  aria-label="Edit project"
                  onClick={() => editProject(project)}
                >
                  <Pencil size={15} />
                </button>

                <button
                  type="button"
                  aria-label="Remove project"
                  onClick={() => setConfirmingProjectRemoval(project.id)}
                >
                  <Trash2 size={15} />
                </button>
              </div>

              {confirmingProjectRemoval === project.id && (
                <div className="profile-project-confirm">
                  <span>Remove this project?</span>
                  <button
                    type="button"
                    onClick={() => removeProject(project.id)}
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingProjectRemoval(null)}
                  >
                    No
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );

  return (
    <>
      <Header />
      <main className="profile-page">
      <div className="profile-container">
        <section className="profile-card">
          <div
            className={`profile-cover ${
              coverImage ? "has-cover-image" : ""
            }`}
            style={
              coverImage
                ? { backgroundImage: `url(${coverImage})` }
                : undefined
            }
          >
            <div className="cover-actions">
              <button
                className="cover-edit"
                type="button"
                onClick={() => coverInput.current?.click()}
              >
                <Camera size={16} /> Change Cover
              </button>

              {coverImage && (
                <button
                  className="cover-remove"
                  type="button"
                  aria-label="Remove cover"
                  onClick={() => removeImage("cover")}
                >
                  <Trash2 size={16} />
                </button>
              )}

              <input
                ref={coverInput}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                hidden
                onChange={(event) =>
                  handleImage(event, "cover")
                }
              />
            </div>
          </div>

          <div className="profile-info">
            <div className="profile-top-actions">
              <div className="profile-avatar-wrapper">
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={`${profile.name} profile`}
                    className="profile-avatar-image"
                  />
                ) : (
                  <div className="profile-avatar">
                    {initials || "FH"}
                  </div>
                )}

                <button
                  className="avatar-camera"
                  type="button"
                  aria-label="Change profile picture"
                  onClick={() => profileInput.current?.click()}
                >
                  <Camera size={16} />
                </button>

                <input
                  ref={profileInput}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  hidden
                  onChange={(event) =>
                    handleImage(event, "profile")
                  }
                />
              </div>

              <div className="profile-buttons">
                <button
                  className="edit-profile-btn"
                  type="button"
                  onClick={openEditor}
                >
                  <Edit size={16} /> Edit Profile
                </button>

                <button
                  className="share-profile-btn"
                  type="button"
                  onClick={shareProfile}
                >
                  <Share2 size={16} /> Share Profile
                </button>

                <div className="more-wrapper">
                  <button
                    className="more-profile-btn"
                    type="button"
                    aria-label="More profile options"
                    aria-expanded={showMore}
                    onClick={() =>
                      setShowMore((value) => !value)
                    }
                  >
                    <MoreHorizontal size={20} />
                  </button>

                  {showMore && (
                    <div className="more-menu">
                      <button
                        type="button"
                        onClick={() => {
                          window.print();
                          setShowMore(false);
                        }}
                      >
                        Print profile
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          openEditor();
                          setShowMore(false);
                        }}
                      >
                        Edit profile details
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setShowMore(false);
                          setMessage(
                            "This profile belongs to the current local browser session."
                          );
                        }}
                      >
                        Profile information
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="profile-identity">
              <div className="profile-name">
                <h1>{profile.name}</h1>
                <p className="profile-username">
                  @{profile.username}
                </p>
              </div>

              <p className="profile-bio">{profile.bio}</p>

              <div className="profile-details">
                {profile.location && (
                  <span>
                    <MapPin size={16} />
                    {profile.location}
                  </span>
                )}

                {profile.profession && (
                  <span>
                    <Briefcase size={16} />
                    {profile.profession}
                  </span>
                )}

                {profile.education && (
                  <span>
                    <GraduationCap size={16} />
                    {profile.education}
                  </span>
                )}
              </div>
            </div>

            <div className="profile-statistics">
              <div className="profile-stat">
                <FileText size={19} />
                <strong>{postCount}</strong>
                <span>Posts</span>
              </div>

              <div className="profile-stat">
                <Users size={19} />
                <strong>{friendCount}</strong>
                <span>Connections</span>
              </div>

              <div className="profile-stat">
                <FolderKanban size={19} />
                <strong>{profile.projects.length}</strong>
                <span>Projects</span>
              </div>

              <div className="profile-stat">
                <Star size={19} />
                <strong>—</strong>
                <span>Rating</span>
              </div>
            </div>
          </div>
        </section>

        {message && (
          <div className="profile-message" role="status">
            <span>{message}</span>

            <button
              type="button"
              aria-label="Dismiss message"
              onClick={() => setMessage("")}
            >
              <X size={16} />
            </button>
          </div>
        )}

        <section className="completion-card">
          <div className="completion-heading">
            <div>
              <h2>Profile completion</h2>
              <p>
                Complete your profile to introduce yourself to the
                community.
              </p>
            </div>

            <strong>{completion}%</strong>
          </div>

          <div
            className="completion-track"
            role="progressbar"
            aria-valuenow={completion}
            aria-valuemin="0"
            aria-valuemax="100"
          >
            <div
              className="completion-progress"
              style={{ width: `${completion}%` }}
            />
          </div>
        </section>

        {/* EDIT PROFILE MODAL */}
        {isEditing && (
          <div
            className="profile-modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) {
                closeEditor();
              }
            }}
          >
            <section
              className="profile-edit-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-profile-title"
            >
              <div className="modal-heading">
                <div>
                  <h2 id="edit-profile-title">
                    Edit your profile
                  </h2>
                  <p>Update your personal information.</p>
                </div>

                <button
                  className="modal-close"
                  type="button"
                  aria-label="Close"
                  onClick={closeEditor}
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave} noValidate>
                <div className="profile-form-grid">
                  {[
                    ["name", "Full Name", "text"],
                    ["username", "Username", "text"],
                    ["location", "Location", "text"],
                    ["profession", "Profession", "text"],
                    ["education", "Education", "text"],
                    ["email", "Email Address", "email"],
                    ["website", "Website", "text"],
                  ].map(([name, label, type]) => (
                    <label
                      className="profile-field"
                      key={name}
                    >
                      {label}
                      {["name", "username"].includes(name)
                        ? " *"
                        : ""}

                      <input
                        name={name}
                        type={type}
                        value={draft[name] || ""}
                        onChange={changeDraft}
                        maxLength={
                          name === "username" ? 20 : 120
                        }
                        aria-invalid={Boolean(errors[name])}
                      />

                      {errors[name] && (
                        <small>{errors[name]}</small>
                      )}
                    </label>
                  ))}

                  <label className="profile-field full-field">
                    Biography

                    <textarea
                      name="bio"
                      rows="4"
                      maxLength="300"
                      value={draft.bio}
                      onChange={changeDraft}
                      aria-invalid={Boolean(errors.bio)}
                    />

                    <span className="character-count">
                      {draft.bio.length}/300
                    </span>

                    {errors.bio && (
                      <small>{errors.bio}</small>
                    )}
                  </label>
                </div>

                <div className="modal-actions">
                  <button
                    className="cancel-btn"
                    type="button"
                    onClick={closeEditor}
                  >
                    Cancel
                  </button>

                  <button
                    className="edit-profile-btn"
                    type="submit"
                    disabled={isSaving}
                  >
                    <Save size={16} />
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        {/* PROFILE TABS */}
        <nav
          className="profile-tabs"
          aria-label="Profile sections"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`profile-tab ${
                activeTab === id ? "active" : ""
              }`}
              onClick={() => setActiveTab(id)}
            >
              <Icon size={17} /> {label}
            </button>
          ))}
        </nav>

        {/* PROFILE CONTENT */}
        <section className="profile-content">
          {activeTab === "about" && (
            <>
              <div className="profile-column">
                <section className="profile-section-card">
                  <div className="profile-section-heading">
                    <div>
                      <Info size={19} />
                      <h2>About</h2>
                    </div>

                    <button
                      className="icon-action"
                      type="button"
                      aria-label="Edit about"
                      onClick={openEditor}
                    >
                      <Edit size={16} />
                    </button>
                  </div>

                  <p className="about-copy">
                    {profile.bio || "No biography added yet."}
                  </p>

                  <h3 className="subheading">
                    Contact Information
                  </h3>

                  <div className="contact-row">
                    <Mail size={17} />
                    <span>
                      {profile.email || "No email added yet."}
                    </span>
                  </div>

                  <h3 className="subheading">Website</h3>

                  <div className="contact-row">
                    <Globe size={17} />

                    {profile.website ? (
                      <a
                        href={
                          profile.website.startsWith("http")
                            ? profile.website
                            : `https://${profile.website}`
                        }
                        target="_blank"
                        rel="noreferrer"
                      >
                        {profile.website}
                      </a>
                    ) : (
                      <span>No website added yet.</span>
                    )}
                  </div>

                  <h3 className="subheading">Top Skills</h3>

                  {profile.skills.length ? (
                    <div className="skill-list">
                      {profile.skills
                        .slice(0, 8)
                        .map((skill) => (
                          <span key={skill}>{skill}</span>
                        ))}
                    </div>
                  ) : (
                    renderEmpty(
                      Lightbulb,
                      "No skills added yet",
                      "Add skills to show what you can do.",
                      <button
                        className="gold-action"
                        type="button"
                        onClick={addSkill}
                      >
                        Add a skill
                      </button>
                    )
                  )}
                </section>

                {renderList(
                  "experience",
                  "Work Experience",
                  Briefcase,
                  ["Role", "Organization", "Duration"]
                )}

                {renderList(
                  "educationHistory",
                  "Education",
                  GraduationCap,
                  ["School", "Degree", "Duration"]
                )}
              </div>

              <div className="profile-column">
                {renderProjects()}

                <section className="profile-section-card">
                  <div className="profile-section-heading">
                    <div>
                      <Activity size={19} />
                      <h2>Recent Activity</h2>
                    </div>

                    <button
                      className="icon-action"
                      type="button"
                      onClick={() => setActiveTab("activity")}
                      aria-label="View activity"
                    >
                      <ExternalLink size={17} />
                    </button>
                  </div>

                  {renderEmpty(
                    Activity,
                    "No recent activity yet",
                    "Your posts and updates will appear here when that feature is connected."
                  )}
                </section>
              </div>
            </>
          )}

          {activeTab === "activity" && (
            <section className="profile-section-card full-width-card">
              <div className="profile-section-heading">
                <div>
                  <Activity size={19} />
                  <h2>Activity</h2>
                </div>
              </div>

              {activityPosts.length === 0 ? (
                renderEmpty(
                  Activity,
                  "No recent activity",
                  "Posts and updates from the FriendsHub feed will appear here."
                )
              ) : (
                <div className="profile-activity-list">
                  {activityPosts.map((post, index) => (
                    <article
                      className="profile-activity-card"
                      key={post.id ?? index}
                    >
                      <div className="profile-activity-header">
                        <div className="profile-activity-avatar">
                          {(post.name || "M").trim().charAt(0).toUpperCase()}
                        </div>

                        <div className="profile-activity-author">
                          <h3>{post.name || "FriendsHub Member"}</h3>
                          <p>
                            {post.username || ""}
                            {post.username && post.time ? " · " : ""}
                            {post.time || ""}
                          </p>
                        </div>
                      </div>

                      <p className="profile-activity-content">
                        {post.content || ""}
                      </p>

                      <div className="profile-activity-meta">
                        <span>{Number(post.likes) || 0} likes</span>
                        <span>
                          {Array.isArray(post.comments) ? post.comments.length : 0} comments
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "projects" && renderProjects()}

          {activeTab === "skills" && (
            <section className="profile-section-card full-width-card">
              <div className="profile-section-heading">
                <div>
                  <Lightbulb size={19} />
                  <h2>Skills</h2>
                </div>

                <button
                  className="gold-action"
                  type="button"
                  onClick={addSkill}
                >
                  <Plus size={16} /> Add Skill
                </button>
              </div>

              {skillFormOpen && (
                <form className="profile-skill-form" onSubmit={saveSkill}>
                  <label htmlFor="profile-skill-input">
                    {editingSkill ? "Edit skill" : "New skill"}
                  </label>

                  <input
                    id="profile-skill-input"
                    type="text"
                    value={skillInput}
                    onChange={(event) => setSkillInput(event.target.value)}
                    placeholder="e.g. React, JavaScript, UI Design"
                    maxLength={50}
                    autoFocus
                  />

                  <div className="profile-skill-form-actions">
                    <button className="gold-action" type="submit">
                      {editingSkill ? "Save Changes" : "Add Skill"}
                    </button>
                    <button
                      className="profile-skill-cancel"
                      type="button"
                      onClick={cancelSkillForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {profile.skills.length ? (
                <div className="profile-skill-manager-list">
                  {profile.skills.map((skill) => (
                    <div className="profile-skill-manager-item" key={skill}>
                      <span>{skill}</span>

                      <div className="profile-skill-manager-actions">
                        <button
                          type="button"
                          aria-label={`Edit ${skill}`}
                          onClick={() => editSkill(skill)}
                        >
                          <Pencil size={15} />
                        </button>

                        {confirmingSkillRemoval === skill ? (
                          <>
                            <span className="profile-skill-confirm-text">
                              Remove?
                            </span>
                            <button
                              type="button"
                              className="profile-skill-confirm"
                              onClick={() => removeSkill(skill)}
                            >
                              Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmingSkillRemoval(null)}
                            >
                              No
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            aria-label={`Remove ${skill}`}
                            onClick={() => setConfirmingSkillRemoval(skill)}
                          >
                            <Trash2 size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                renderEmpty(
                  Lightbulb,
                  "No skills added yet",
                  "Add your skills to help people understand your strengths.",
                  <button
                    className="gold-action"
                    type="button"
                    onClick={addSkill}
                  >
                    Add your first skill
                  </button>
                )
              )}
            </section>
          )}

          {activeTab === "connections" && (
            <section className="profile-section-card full-width-card">
              <div className="profile-section-heading">
                <div>
                  <Users size={19} />
                  <h2>Connections</h2>
                </div>
              </div>

              {profileFriends.length === 0 ? (
                renderEmpty(
                  Users,
                  "No connections yet",
                  "Your accepted friends will appear here."
                )
              ) : (
                <div className="profile-connections-grid">
                  {profileFriends.map((friend, index) => {
                    const initials =
                      friend.initials ||
                      (friend.name || "Friend")
                        .split(" ")
                        .filter(Boolean)
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase();

                    return (
                      <article
                        className="profile-connection-card"
                        key={friend.id ?? friend.username ?? index}
                      >
                        <div className="profile-connection-avatar">
                          {initials}
                        </div>

                        <div className="profile-connection-info">
                          <h3>{friend.name || "FriendsHub Member"}</h3>
                          {friend.username && (
                            <p>@{friend.username}</p>
                          )}
                          {friend.role && (
                            <span>{friend.role}</span>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {activeTab === "experience" && (
            <section className="profile-section-card profile-experience-manager">
              <div className="profile-section-heading">
                <div>
                  <Briefcase size={19} />
                  <h2>Work Experience</h2>
                </div>

                <button
                  type="button"
                  className="gold-action"
                  onClick={addExperience}
                >
                  <Plus size={17} />
                  Add Experience
                </button>
              </div>

              {experienceFormOpen && (
                <form className="profile-experience-form" onSubmit={saveExperience}>
                  <h3>{editingExperience ? "Edit Experience" : "Add Experience"}</h3>

                  <label htmlFor="experience-role">Role</label>
                  <input
                    id="experience-role"
                    value={experienceInput.role}
                    onChange={(event) =>
                      setExperienceInput({
                        ...experienceInput,
                        role: event.target.value,
                      })
                    }
                    placeholder="e.g. Frontend Developer"
                    required
                  />

                  <label htmlFor="experience-organization">Organization</label>
                  <input
                    id="experience-organization"
                    value={experienceInput.organization}
                    onChange={(event) =>
                      setExperienceInput({
                        ...experienceInput,
                        organization: event.target.value,
                      })
                    }
                    placeholder="Company or organization"
                    required
                  />

                  <label htmlFor="experience-duration">Duration</label>
                  <input
                    id="experience-duration"
                    value={experienceInput.duration}
                    onChange={(event) =>
                      setExperienceInput({
                        ...experienceInput,
                        duration: event.target.value,
                      })
                    }
                    placeholder="e.g. Jan 2025 – Present"
                    required
                  />

                  <div className="profile-experience-form-actions">
                    <button type="submit" className="gold-action">
                      {editingExperience ? "Save Changes" : "Save Experience"}
                    </button>
                    <button
                      type="button"
                      className="profile-experience-cancel"
                      onClick={cancelExperienceForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {(profile.experience || []).length === 0 ? (
                renderEmpty(
                  Briefcase,
                  "No work experience added",
                  "Add your roles and organizations to build your professional profile."
                )
              ) : (
                <div className="profile-experience-list">
                  {(profile.experience || []).map((item) => (
                    <article className="profile-list-item" key={item.id}>
                      <div className="profile-list-icon">
                        <Briefcase size={19} />
                      </div>

                      <div className="profile-list-copy">
                        <h3>{item.role}</h3>
                        <p>{item.organization} · {item.duration}</p>
                      </div>

                      <div className="profile-list-actions">
                        <button
                          type="button"
                          aria-label="Edit experience"
                          onClick={() => editExperience(item)}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label="Remove experience"
                          onClick={() =>
                            setConfirmingExperienceRemoval(item.id)
                          }
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {confirmingExperienceRemoval === item.id && (
                        <div className="profile-experience-confirm">
                          <span>Remove this experience?</span>
                          <button
                            type="button"
                            onClick={() => removeExperience(item.id)}
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingExperienceRemoval(null)}
                          >
                            No
                          </button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "education" && (
            <section className="profile-section-card profile-education-manager">
              <div className="profile-section-heading">
                <div>
                  <GraduationCap size={20} />
                  <h2>Education</h2>
                </div>

                <button
                  type="button"
                  className="gold-action"
                  onClick={addEducation}
                >
                  Add Education
                </button>
              </div>

              {educationFormOpen && (
                <form className="profile-education-form" onSubmit={saveEducation}>
                  <h3>{editingEducation ? "Edit Education" : "Add Education"}</h3>

                  <label htmlFor="education-school">School</label>
                  <input
                    id="education-school"
                    value={educationInput.school}
                    onChange={(event) =>
                      setEducationInput({
                        ...educationInput,
                        school: event.target.value,
                      })
                    }
                    placeholder="School or university name"
                    required
                  />

                  <label htmlFor="education-degree">Degree</label>
                  <input
                    id="education-degree"
                    value={educationInput.degree}
                    onChange={(event) =>
                      setEducationInput({
                        ...educationInput,
                        degree: event.target.value,
                      })
                    }
                    placeholder="e.g. Computer Science"
                    required
                  />

                  <label htmlFor="education-duration">Duration</label>
                  <input
                    id="education-duration"
                    value={educationInput.duration}
                    onChange={(event) =>
                      setEducationInput({
                        ...educationInput,
                        duration: event.target.value,
                      })
                    }
                    placeholder="e.g. 2024 – 2027"
                    required
                  />

                  <div className="profile-education-form-actions">
                    <button type="submit" className="gold-action">
                      {editingEducation ? "Save Changes" : "Save Education"}
                    </button>
                    <button
                      type="button"
                      className="profile-education-cancel"
                      onClick={cancelEducationForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {(profile.educationHistory || []).length === 0 ? (
                renderEmpty(
                  GraduationCap,
                  "No education added",
                  "Add your schools, degrees and study periods to your profile."
                )
              ) : (
                <div className="profile-education-list">
                  {(profile.educationHistory || []).map((item) => (
                    <article className="profile-list-item" key={item.id}>
                      <div className="profile-list-icon">
                        <GraduationCap size={19} />
                      </div>

                      <div className="profile-list-copy">
                        <h3>{item.school}</h3>
                        <p>{item.degree} · {item.duration}</p>
                      </div>

                      <div className="profile-list-actions">
                        <button
                          type="button"
                          aria-label="Edit education"
                          onClick={() => editEducation(item)}
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          type="button"
                          aria-label="Remove education"
                          onClick={() => setConfirmingEducationRemoval(item.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      {confirmingEducationRemoval === item.id && (
                        <div className="profile-education-confirm">
                          <span>Remove this education entry?</span>
                          <button
                            type="button"
                            onClick={() => removeEducation(item.id)}
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmingEducationRemoval(null)}
                          >
                            No
                          </button>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "certifications" && (
            <div className="profile-column full-width-card">
              {renderList(
                "certifications",
                "Certifications & Achievements",
                Award,
                ["Certification", "Organization", "Year"]
              )}

              {renderList(
                "languages",
                "Languages",
                Languages,
                ["Language", "Proficiency"]
              )}
            </div>
          )}
        </section>
      </div>
      </main>
      <Footer />
    </>
  );
}

export default Profile;
