import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Loader2, Trash2, LayoutDashboard, MessageSquareQuote, LogOut } from 'lucide-react';

const Dashboard = () => {
    const { logout, currentUser } = useAuth();
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('projects');
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);

    // --- Projects State ---
    const [projects, setProjects] = useState([]);
    const [projectForm, setProjectForm] = useState({
        title: '',
        category: '',
        projectUrl: '',
        imageFile: null,
        videoFile: null
    });

    // --- Testimonials State ---
    const [testimonials, setTestimonials] = useState([]);
    const [testimonialForm, setTestimonialForm] = useState({
        name: '',
        role: '',
        quote: '',
        metric: '',
        metricGoal: '',
        type: 'small',
        dark: 'false',
        avatarFile: null
    });

    const categories = ["Branding", "Video Production", "Web Development", "UI/UX", "Marketing"];
    const testimonialTypes = ["small", "wide", "large"];
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

    useEffect(() => {
        if (activeTab === 'projects') {
            fetchProjects();
        } else {
            fetchTestimonials();
        }
    }, [activeTab]);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/projects`);
            const data = await response.json();
            setProjects(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching projects: ", error);
        }
        setLoading(false);
    };

    const fetchTestimonials = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/api/testimonials`);
            const data = await response.json();
            setTestimonials(Array.isArray(data) ? data : []);
        } catch (error) {
            console.error("Error fetching testimonials: ", error);
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        logout();
        navigate('/admin/login');
    };

    // --- Project Handlers ---
    const handleProjectSubmit = async (e) => {
        e.preventDefault();
        if (!projectForm.title || !projectForm.category || !projectForm.imageFile) {
            alert("Please fill required fields");
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('title', projectForm.title);
            formData.append('category', projectForm.category);
            formData.append('projectUrl', projectForm.projectUrl);
            formData.append('image', projectForm.imageFile);
            if (projectForm.videoFile) {
                formData.append('video', projectForm.videoFile);
            }

            const response = await fetch(`${API_BASE_URL}/api/projects`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to upload project');
            }

            setProjectForm({ title: '', category: '', projectUrl: '', imageFile: null, videoFile: null });
            if (document.getElementById('project-image')) document.getElementById('project-image').value = '';
            if (document.getElementById('project-video')) document.getElementById('project-video').value = '';
            fetchProjects();
        } catch (error) {
            alert("Error adding project: " + error.message);
        }
        setUploading(false);
    };

    const handleProjectDelete = async (id) => {
        if (!window.confirm("Delete project?")) return;
        try {
            await fetch(`${API_BASE_URL}/api/projects/${id}`, { method: 'DELETE' });

            fetchProjects();
        } catch (error) {
            console.error(error);
        }
    };

    // --- Testimonial Handlers ---
    const handleTestimonialSubmit = async (e) => {
        e.preventDefault();
        if (!testimonialForm.name || !testimonialForm.quote) {
            alert("Please fill required fields");
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('name', testimonialForm.name);
            formData.append('role', testimonialForm.role);
            formData.append('quote', testimonialForm.quote);
            formData.append('metric', testimonialForm.metric);
            formData.append('metricGoal', testimonialForm.metricGoal);
            formData.append('type', testimonialForm.type);
            formData.append('dark', testimonialForm.dark);
            if (testimonialForm.avatarFile) {
                formData.append('avatar', testimonialForm.avatarFile);
            }

            const response = await fetch(`${API_BASE_URL}/api/testimonials`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                throw new Error(errorData.error || 'Failed to add testimonial (Server returned ' + response.status + ')');
            }

            setTestimonialForm({
                name: '', role: '', quote: '', metric: '', metricGoal: '',
                type: 'small', dark: 'false', avatarFile: null
            });
            if (document.getElementById('avatar-file')) document.getElementById('avatar-file').value = '';
            fetchTestimonials();
            alert("Testimonial added successfully!");
        } catch (error) {
            console.error("Testimonial submission error:", error);
            alert("Error: " + error.message);
        }
        setUploading(false);
    };

    const handleTestimonialDelete = async (id) => {
        if (!window.confirm("Delete testimonial?")) return;
        try {
            await fetch(`http://localhost:5001/api/testimonials/${id}`, { method: 'DELETE' });
            fetchTestimonials();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-[#f8f9fa] flex">
            {/* Sidebar */}
            <div className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col p-6">
                <div className="mb-10">
                    <h1 className="text-2xl font-bold tracking-tighter text-primary">UNIFY. <span className="text-xs font-medium text-muted-foreground">ADMIN</span></h1>
                </div>

                <nav className="flex-grow space-y-2">
                    <button
                        onClick={() => setActiveTab('projects')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'projects' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-accent'}`}
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Projects</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('testimonials')}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'testimonials' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-accent'}`}
                    >
                        <MessageSquareQuote size={20} />
                        <span className="font-medium">Testimonials</span>
                    </button>
                </nav>

                <div className="pt-6 border-t font-medium">
                    <div className="mb-4 px-4 text-xs text-muted-foreground truncate">{currentUser?.email}</div>
                    <button onClick={handleLogout} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors">
                        <LogOut size={20} />
                        <span>Log Out</span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-grow p-10">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-3xl font-bold capitalize">{activeTab} Management</h2>
                    </div>

                    {activeTab === 'projects' ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Project Form */}
                            <Card className="lg:col-span-1 border-none shadow-xl shadow-black/5">
                                <CardHeader>
                                    <CardTitle>Add New Project</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleProjectSubmit} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Title</Label>
                                            <Input value={projectForm.title} onChange={e => setProjectForm({ ...projectForm, title: e.target.value })} placeholder="Project Title" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Category</Label>
                                            <Select onValueChange={val => setProjectForm({ ...projectForm, category: val })} value={projectForm.category}>
                                                <SelectTrigger><SelectValue placeholder="Select Category" /></SelectTrigger>
                                                <SelectContent>
                                                    {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Project Link (Social Media, etc.)</Label>
                                            <Input value={projectForm.projectUrl} onChange={e => setProjectForm({ ...projectForm, projectUrl: e.target.value })} placeholder="https://..." />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Thumbnail Image</Label>
                                            <Input id="project-image" type="file" onChange={e => setProjectForm({ ...projectForm, imageFile: e.target.files[0] })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Video File (Optional)</Label>
                                            <Input id="project-video" type="file" accept="video/*" onChange={e => setProjectForm({ ...projectForm, videoFile: e.target.files[0] })} />
                                        </div>
                                        <Button disabled={uploading} className="w-full mt-4 h-12 rounded-xl">
                                            {uploading ? <Loader2 className="animate-spin" /> : "Add Project"}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Project List */}
                            <Card className="lg:col-span-2 border-none shadow-xl shadow-black/5">
                                <CardHeader><CardTitle>Existing Projects</CardTitle></CardHeader>
                                <CardContent>
                                    {loading ? <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div> : (
                                        <div className="grid grid-cols-1 gap-4">
                                            {projects.map(p => (
                                                <div key={p.id} className="flex items-center gap-4 p-4 rounded-2xl border bg-white group hover:border-primary/50 transition-all">
                                                    <img src={p.image} className="w-20 h-20 rounded-xl object-cover" />
                                                    <div className="flex-grow">
                                                        <h4 className="font-bold">{p.title}</h4>
                                                        <p className="text-sm text-muted-foreground">{p.category}</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" onClick={() => handleProjectDelete(p.id)} className="text-red-500 hover:bg-red-50"><Trash2 size={20} /></Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Testimonial Form */}
                            <Card className="lg:col-span-1 border-none shadow-xl shadow-black/5">
                                <CardHeader><CardTitle>Add Testimonial</CardTitle></CardHeader>
                                <CardContent>
                                    <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                                        <div className="space-y-2">
                                            <Label>Client Name</Label>
                                            <Input value={testimonialForm.name} onChange={e => setTestimonialForm({ ...testimonialForm, name: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Role/Company</Label>
                                            <Input value={testimonialForm.role} onChange={e => setTestimonialForm({ ...testimonialForm, role: e.target.value })} />
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Quote</Label>
                                            <textarea className="w-full h-32 p-3 rounded-lg border focus:ring-1 focus:ring-primary outline-none" value={testimonialForm.quote} onChange={e => setTestimonialForm({ ...testimonialForm, quote: e.target.value })} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Metric (e.g. 8X)</Label>
                                                <Input value={testimonialForm.metric} onChange={e => setTestimonialForm({ ...testimonialForm, metric: e.target.value })} placeholder="8X" />
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Metric Goal (e.g. ROI)</Label>
                                                <Input value={testimonialForm.metricGoal} onChange={e => setTestimonialForm({ ...testimonialForm, metricGoal: e.target.value })} placeholder="Growth" />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label>Card Type</Label>
                                                <Select onValueChange={v => setTestimonialForm({ ...testimonialForm, type: v })} value={testimonialForm.type}>
                                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                                    <SelectContent>{testimonialTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent>
                                                </Select>
                                            </div>
                                            <div className="space-y-2">
                                                <Label>Theme</Label>
                                                <Button
                                                    type="button"
                                                    variant={testimonialForm.dark === 'true' ? 'default' : 'outline'}
                                                    className="w-full"
                                                    onClick={() => setTestimonialForm({ ...testimonialForm, dark: testimonialForm.dark === 'true' ? 'false' : 'true' })}
                                                >
                                                    {testimonialForm.dark === 'true' ? 'Dark Mode' : 'Light Mode'}
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Avatar Image (optional)</Label>
                                            <Input id="avatar-file" type="file" onChange={e => setTestimonialForm({ ...testimonialForm, avatarFile: e.target.files[0] })} />
                                        </div>
                                        <div className="flex gap-4 pt-2">
                                            <Button
                                                type="button"
                                                variant={testimonialForm.dark === 'true' ? 'default' : 'outline'}
                                                className="flex-grow"
                                                onClick={() => setTestimonialForm({ ...testimonialForm, dark: testimonialForm.dark === 'true' ? 'false' : 'true' })}
                                            >
                                                Dark Mode: {testimonialForm.dark === 'true' ? 'ON' : 'OFF'}
                                            </Button>
                                        </div>
                                        <Button disabled={uploading} className="w-full mt-4 h-12 rounded-xl">
                                            {uploading ? <Loader2 className="animate-spin" /> : "Add Testimonial"}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Testimonial List */}
                            <Card className="lg:col-span-2 border-none shadow-xl shadow-black/5">
                                <CardHeader><CardTitle>Existing Testimonials</CardTitle></CardHeader>
                                <CardContent>
                                    {loading ? <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div> : (
                                        <div className="grid grid-cols-1 gap-4">
                                            {testimonials.map(t => (
                                                <div key={t.id} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${t.dark ? 'bg-black text-white' : 'bg-white'}`}>
                                                    <img src={t.author.avatar} className="w-12 h-12 rounded-full object-cover border" />
                                                    <div className="flex-grow">
                                                        <h4 className="font-bold">{t.author.name}</h4>
                                                        <p className="text-xs opacity-60 line-clamp-1">{t.quote}</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" onClick={() => handleTestimonialDelete(t.id)} className="text-red-500 hover:bg-red-50"><Trash2 size={20} /></Button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
