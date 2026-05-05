/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/set-state-in-effect */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// import { useState, useEffect } from 'react';
// import { 
//   Box, CssBaseline, ThemeProvider, createTheme, AppBar, Toolbar, Typography, 
//   Paper, Stack, TextField, Button, CircularProgress, 
//   Fade, IconButton, Chip
// } from '@mui/material';
// import { 
//   AutoAwesome as Sparkles, 
//   Bolt, 
//   History as HistoryIcon, 
//   CloudDownload as Download, 
//   Image as ImageIcon,
//   Memory as Cpu,
//   Security,
//   Dashboard
// } from '@mui/icons-material';
// import axios from 'axios';

// // --- 1. INTERFACES (Fixes 'any' errors) ---
// interface HistoryItem {
//   _id: string;
//   prompt: string;
//   image_data: string;
//   created_at: string;
// }

// // --- 2. ELITE OBSIDIAN THEME ---
// const theme = createTheme({
//   palette: {
//     mode: 'dark',
//     background: { default: '#020617', paper: '#0B1120' },
//     primary: { main: '#3B82F6' },
//   },
//   typography: {
//     fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif',
//   },
//   shape: { borderRadius: 8 }
// });

// export default function App() {
//   const [prompt, setPrompt] = useState<string>("");
//   const [loading, setLoading] = useState<boolean>(false);
//   const [currentImage, setCurrentImage] = useState<string | null>(null);
//   const [history, setHistory] = useState<HistoryItem[]>([]);

//   // Function to fetch history
//   const fetchHistory = async () => {
//     try {
//       const res = await axios.get('http://127.0.0.1:8000/api/ai/history');
//       setHistory(res.data.history);
     
//     } catch (_error) { 
//       console.error("Vault sync failed."); 
//     }
//   };

//   useEffect(() => {
//     // eslint-disable-next-line react-hooks/set-state-in-effect
//     fetchHistory();
//   }, []);

//   const handleGenerate = async () => {
//     if (!prompt) return;
//     setLoading(true);
//     setCurrentImage(null);
//     try {
//       const res = await axios.post('http://127.0.0.1:8000/api/ai/generate', { prompt });
//       setCurrentImage(res.data.image);
//       await fetchHistory();
//       setPrompt("");
//     } catch (_error) { 
//       alert("AI Neural Node is currently busy. Please retry."); 
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <CssBaseline />
//       <Box sx={{ minHeight: '100vh', bgcolor: '#020617', display: 'flex', flexDirection: 'column' }}>
        
//         {/* 1. STICKY HEADER */}
//         <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'rgba(2, 6, 23, 0.8)', borderBottom: '1px solid #1E293B', backdropFilter: 'blur(10px)', top: 0, zIndex: 1200 }}>
//           <Toolbar sx={{ justifyContent: 'space-between', px: 4 }}>
//             <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
//               <Box sx={{ p: 1, borderRadius: 1.5, bgcolor: '#3B82F6', display: 'flex', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>
//                 <Sparkles sx={{ color: '#FFF', fontSize: 22 }} />
//               </Box>
//               <Typography variant="h6" sx={{ fontWeight: 900, letterSpacing: 1 }}>
//                 VANTAGE <span style={{ color: '#3B82F6' }}>STUDIO</span>
//               </Typography>
//             </Stack>
//             <Chip label="Neural Link: Active" color="primary" variant="outlined" size="small" sx={{ fontWeight: 800, fontSize: 10 }} />
//           </Toolbar>
//         </AppBar>

//         <Box sx={{ p: 4, flexGrow: 1, maxWidth: '1800px', margin: '0 auto', width: '100%' }}>
//           {/* Main Layout using CSS Grid through Box */}
//           <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '420px 1fr' }, gap: 4 }}>
            
//             {/* 2. LEFT: CONTROL PANEL */}
//             <Stack spacing={3}>
//               <Paper elevation={0} sx={{ p: 4, border: '1px solid #1E293B', bgcolor: '#0B1120' }}>
//                 <Typography variant="caption" sx={{ fontWeight: 900, color: "#64748B", mb: 2, display: 'block', letterSpacing: 2 }}>
//                   PROMPT INGESTION
//                 </Typography>
//                 <TextField
//                   fullWidth
//                   multiline
//                   rows={4}
//                   placeholder="Enter visual descriptors..."
//                   value={prompt}
//                   onChange={(e) => setPrompt(e.target.value)}
//                   sx={{ "& .MuiOutlinedInput-root": { bgcolor: '#020617', fontSize: '13px' } }}
//                 />
//                 <Button 
//                   fullWidth 
//                   variant="contained" 
//                   onClick={handleGenerate}
//                   disabled={loading || !prompt}
//                   startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <Cpu />}
//                   sx={{ mt: 3, py: 2, fontWeight: 900, bgcolor: '#3B82F6', "&:hover": { bgcolor: '#2563EB' } }}
//                 >
//                   {loading ? "GENERATING..." : "EXECUTE GENERATION"}
//                 </Button>
//               </Paper>

//               {/* CAPABILITIES */}
//               <Stack spacing={1}>
//                  {[
//                    { l: 'Stable Diffusion XL Core', i: <Dashboard sx={{fontSize: 18}}/> },
//                    { l: 'Bypass Latency Mode', i: <Bolt sx={{fontSize: 18}}/> },
//                    { l: 'AES-256 Encryption', i: <Security sx={{fontSize: 18}}/> }
//                  ].map((item, i) => (
//                    <Paper key={i} variant="outlined" sx={{ p: 2, display: 'flex', sx: { alignItems: 'center' }, gap: 2, borderColor: '#1E293B' }}>
//                       <Box sx={{ color: '#3B82F6', display: 'flex' }}>{item.i}</Box>
//                       <Typography variant="caption" sx={{ fontWeight: 800, color: "#94A3B8" }}>{item.l.toUpperCase()}</Typography>
//                    </Paper>
//                  ))}
//               </Stack>
//             </Stack>

//             {/* 3. RIGHT: WORKSPACE */}
//             <Stack spacing={4}>
//               <Paper elevation={0} sx={{ 
//                 height: '550px', border: '2px dashed #1E293B', borderRadius: 6, 
//                 display: 'flex', sx: { alignItems: 'center', justifyContent: 'center' }, 
//                 bgcolor: 'rgba(15, 23, 42, 0.3)', position: 'relative', overflow: 'hidden'
//               }}>
//                 {!currentImage && !loading && (
//                   <Box sx={{ textAlign: 'center', opacity: 0.1 }}>
//                     <ImageIcon sx={{ fontSize: 100 }} />
//                     <Typography variant="h6" sx={{ letterSpacing: 4, fontWeight: 900 }}>AWAITING DATA</Typography>
//                   </Box>
//                 )}

//                 {currentImage && !loading && (
//                   <Fade in={true}>
//                     <Box sx={{ width: '100%', height: '100%', p: 2, position: 'relative', display: 'flex', justifyContent: 'center' }}>
//                       <img src={currentImage} alt="AI Art" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '24px' }} />
//                       <IconButton sx={{ position: 'absolute', bottom: 30, right: 30, bgcolor: '#FFF', color: '#000', "&:hover": {bgcolor: '#E2E8F0'} }}>
//                          <Download />
//                       </IconButton>
//                     </Box>
//                   </Fade>
//                 )}

//                 {loading && (
//                   <Box sx={{ textAlign: 'center' }}>
//                     <CircularProgress size={60} thickness={2} />
//                     <Typography variant="body2" sx={{ mt: 2, color: '#3B82F6', letterSpacing: 2, fontWeight: 900 }}>SYNCING NEURAL NODES...</Typography>
//                   </Box>
//                 )}
//               </Paper>

//               {/* ASSET VAULT */}
//               <Box>
//                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 3 }}>
//                     <HistoryIcon sx={{ color: '#3B82F6' }} />
//                     <Typography variant="subtitle2" sx={{ fontWeight: 900, letterSpacing: 2 }}>ASSET VAULT</Typography>
//                  </Stack>
//                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
//                     {history.map((item) => (
//                       <Paper key={item._id} elevation={0} sx={{ 
//                         aspectRatio: '1/1', border: '1px solid #1E293B', 
//                         overflow: 'hidden', position: 'relative', cursor: 'pointer',
//                         "&:hover img": { transform: 'scale(1.05)' }
//                       }}>
//                         <img src={item.image_data} alt="History" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.4s' }} />
//                       </Paper>
//                     ))}
//                  </Box>
//               </Box>
//             </Stack>
//           </Box>
//         </Box>

//         {/* FOOTER */}
//         <Box sx={{ p: 6, textAlign: 'center', borderTop: '1px solid #1E293B', opacity: 0.3, mt: 'auto' }}>
//            <Typography variant="caption" sx={{ fontWeight: 800, letterSpacing: 3 }}>
//              VANTAGE CORE v2.0 • DISTRIBUTED VIA NODE 8000
//            </Typography>
//         </Box>
//       </Box>
//     </ThemeProvider>
//   );
// }



import { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Typography,
  Paper,
  Stack,
  TextField,
  Button,
  CircularProgress,
  Avatar,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  AppBar,
  Toolbar,
} from "@mui/material";
import {
  AutoAwesome as Sparkles,
  Bolt,
  CloudDownload as Download,
  ContentCopy as Copy,
  ChevronLeft,
  ChevronRight,
  MoreHoriz as MoreHorizontal,
  Send,
  Add as Plus,
  Person as User,
  Share as Share2,
} from "@mui/icons-material";

// --- 1. TYPES & INTERFACES (Strict Typing) ---
interface Message {
  role: "user" | "ai";
  text: string;
  image?: string;
}

interface Chat {
  id: string;
  title: string;
  messages: Message[];
}

// --- 2. ELITE THEME SETUP ---
const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: "#F8FAFC", paper: "#FFFFFF" },
    primary: { main: "#334155" },
    secondary: { main: "#2563EB" },
  },
  typography: {
    fontFamily: '"Inter", "Arial", sans-serif',
  },
  shape: { borderRadius: 10 },
});

export default function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  // Menu & Dialog States
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [menuChatId, setMenuChatId] = useState<string | null>(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [openRename, setOpenRename] = useState(false);
  const [newName, setNewName] = useState("");

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem("vantage_chats");
    if (saved) {
      const parsed: Chat[] = JSON.parse(saved);
      setChats(parsed);
      if (parsed.length > 0) setActiveChatId(parsed[0].id);
    }
  }, []);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem("vantage_chats", JSON.stringify(chats));
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats]);

  const activeChat = chats.find((c) => c.id === activeChatId);

  const createNewChat = () => {
    const newChat: Chat = {
      id: Date.now().toString(),
      title: "New Concept",
      messages: [],
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newChat.id);
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || !activeChatId) return;

    const userMsg: Message = { role: "user", text: prompt };
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChatId
          ? {
              ...c,
              messages: [...c.messages, userMsg],
              title: c.messages.length === 0 ? prompt.substring(0, 20) : c.title,
            }
          : c
      )
    );

    setPrompt("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:8000/api/ai/generate", {
        prompt: userMsg.text,
      });
      const aiMsg: Message = {
        role: "ai",
        text: "Vision generated successfully:",
        image: res.data.image,
      };
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChatId ? { ...c, messages: [...c.messages, aiMsg] } : c
        )
      );
    } catch (_err) {
      alert("AI Engine error. Check backend.");
    }
    setLoading(false);
  };

  const deleteChat = () => {
    setChats((prev) => prev.filter((c) => c.id !== menuChatId));
    setOpenDelete(false);
    setAnchorEl(null);
  };

  const renameChat = () => {
    setChats((prev) =>
      prev.map((c) => (c.id === menuChatId ? { ...c, title: newName } : c))
    );
    setOpenRename(false);
    setAnchorEl(null);
    setNewName("");
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: "flex", height: "100vh", bgcolor: "#FFF" }}>
        {/* --- SIDEBAR --- */}
        <Box
          sx={{
            width: isSidebarOpen ? 280 : 0,
            transition: "width 0.3s ease",
            bgcolor: "#0F172A",
            color: "#FFF",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ p: 2 }}>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<Plus />}
              onClick={createNewChat}
              sx={{ color: "#FFF", borderColor: "#334155", textTransform: "none" }}
            >
              New Studio Chat
            </Button>
          </Box>
          <Box sx={{ flexGrow: 1, overflowY: "auto", px: 1 }}>
            <List>
              {chats.map((c) => (
                <ListItem
                  key={c.id}
                  onClick={() => setActiveChatId(c.id)}
                  sx={{
                    borderRadius: 2,
                    mb: 0.5,
                    cursor: "pointer",
                    bgcolor: activeChatId === c.id ? "#1E293B" : "transparent",
                    "&:hover": { bgcolor: "#1E293B" },
                  }}
                >
                  <ListItemText
                    primary={
                      <Typography noWrap sx={{ fontSize: "12px", color: "#E2E8F0" }}>
                        {c.title}
                      </Typography>
                    }
                  />
                  <IconButton
                    size="small"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAnchorEl(e.currentTarget);
                      setMenuChatId(c.id);
                    }}
                  >
                    <MoreHorizontal sx={{ color: "#64748B", fontSize: 16 }} />
                  </IconButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Box>

        {/* --- MAIN CONTENT --- */}
        <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
          <AppBar
            position="static"
            elevation={0}
            sx={{ bgcolor: "#FFF", borderBottom: "1px solid #E2E8F0", color: "#000" }}
          >
            <Toolbar sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <IconButton onClick={() => setSidebarOpen(!isSidebarOpen)}>
                  {isSidebarOpen ? <ChevronLeft /> : <ChevronRight />}
                </IconButton>
                <Sparkles sx={{ color: "#2563EB" }} />
                <Typography sx={{ fontWeight: 800, fontSize: "14px" }}>VANTAGE AI STUDIO</Typography>
              </Stack>
              <Stack direction="row" spacing={1}>
                <IconButton size="small"><Share2 fontSize="small" /></IconButton>
              </Stack>
            </Toolbar>
          </AppBar>

          {/* Messages Area */}
          <Box sx={{ flexGrow: 1, overflowY: "auto", p: 4, display: "flex", flexDirection: "column", gap: 3 }}>
            {!activeChat || activeChat.messages.length === 0 ? (
              <Box sx={{ mt: 10, textAlign: "center", opacity: 0.2 }}>
                <Typography sx={{ fontWeight: 900, fontSize: "2rem" }}>How can I help you today?</Typography>
              </Box>
            ) : (
              activeChat.messages.map((m, i) => (
                <Box key={i} sx={{ alignSelf: m.role === "user" ? "flex-end" : "flex-start", maxWidth: "80%" }}>
                  <Stack direction={m.role === "user" ? "row-reverse" : "row"} spacing={2}>
                    <Avatar sx={{ bgcolor: m.role === "user" ? "#334155" : "#2563EB", width: 32, height: 32 }}>
                      {m.role === "user" ? <User sx={{ fontSize: 18 }} /> : <Bolt sx={{ fontSize: 18 }} />}
                    </Avatar>
                    <Paper elevation={0} sx={{ p: 2, bgcolor: m.role === "user" ? "#F1F5F9" : "transparent", border: m.role === "ai" ? "none" : "1px solid #E2E8F0", borderRadius: 3 }}>
                      <Typography sx={{ fontSize: "13px" }}>{m.text}</Typography>
                      {m.image && (
                        <Box sx={{ mt: 2 }}>
                          <img src={m.image} alt="AI" style={{ maxWidth: "100%", borderRadius: "8px" }} />
                          <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                            <Button size="small" startIcon={<Download />} onClick={() => window.open(m.image)}>Save</Button>
                            <Button size="small" startIcon={<Copy />} onClick={() => navigator.clipboard.writeText(chats.find(c => c.id === activeChatId)?.messages[i-1].text || "")}>Copy</Button>
                          </Stack>
                        </Box>
                      )}
                    </Paper>
                  </Stack>
                </Box>
              ))
            )}
          </Box>

          {/* Input Panel */}
          <Box sx={{ p: 4, bgcolor: "#FFF", borderTop: "1px solid #E2E8F0" }}>
            <Paper elevation={0} sx={{ maxWidth: 800, mx: "auto", p: 1, border: "1px solid #E2E8F0", borderRadius: 4, display: "flex", alignItems: "center" }}>
              <TextField
                fullWidth
                multiline
                maxRows={4}
                variant="standard"
                placeholder="Message Vantage AI..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleGenerate();
                    }
                }}
                slotProps={{ input: { disableUnderline: true, sx: { px: 2, fontSize: "14px" } } }}
              />
              <IconButton onClick={handleGenerate} disabled={loading || !prompt.trim()} sx={{ bgcolor: "#334155", color: "#FFF", "&:hover": { bgcolor: "#1E293B" } }}>
                {loading ? <CircularProgress size={20} color="inherit" /> : <Send />}
              </IconButton>
            </Paper>
          </Box>
        </Box>

        {/* --- DIALOGS & MENUS --- */}
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItem onClick={() => setOpenRename(true)}>Rename</MenuItem>
          <MenuItem onClick={() => setOpenDelete(true)} sx={{ color: "error.main" }}>Delete</MenuItem>
        </Menu>

        <Dialog open={openRename} onClose={() => setOpenRename(false)}>
          <DialogTitle sx={{ fontWeight: 900 }}>Rename Chat</DialogTitle>
          <DialogContent>
            <TextField fullWidth value={newName} onChange={(e) => setNewName(e.target.value)} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenRename(false)}>Cancel</Button>
            <Button onClick={renameChat} variant="contained">Save</Button>
          </DialogActions>
        </Dialog>

        <Dialog open={openDelete} onClose={() => setOpenDelete(false)}>
          <DialogTitle sx={{ fontWeight: 900 }}>Confirm Deletion</DialogTitle>
          <DialogContent>This action cannot be undone.</DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDelete(false)}>Cancel</Button>
            <Button onClick={deleteChat} variant="contained" color="error">Delete</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
}