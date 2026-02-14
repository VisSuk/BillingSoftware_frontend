
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Settings as SettingsIcon,
  Bell,
  ShieldAlert,
  CheckCircle2,
  User as UserIcon,
  Mail,
  Shield,
  Lock,
  Smartphone,
  Globe,
  Clock,
  DollarSign,
  Upload,
  Camera,
  Trash2,
  RefreshCw,
  Eye,
  EyeOff,
  AlertTriangle,
  Loader2,
  X
} from 'lucide-react';
import { authAPI } from '../services/authAPI';
import { editProfileApi, resetPasswordApi } from '@/services/allApi';
import { profile } from 'console';
import { serverUrl } from '@/services/serverUrl';
import { useAuth } from '@/context/AuthContext';

type TabType = 'profile' | 'account' | 'security' | 'notifications';

export const Settings: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  // const currentUser = authAPI.getCurrentUser();         OLD WAY OF GETTING USER

  //AUTH CONTEXT
  const { user, setUser } = useAuth()

  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [isSaved, setIsSaved] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isDeactivateModalOpen, setIsDeactivateModalOpen] = useState(false);
  const [isDeactivating, setIsDeactivating] = useState(false);

  //Image preview + holding State
  const [preview, setPreview] = useState("")
  const [profilePicture, setProfilePicture] = useState<File | null>(null)
  console.log(preview)

  // Form States
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    bio: '',
    profilePic: "",
  });
  console.log(profileData)


  const [accountData, setAccountData] = useState({
    language: 'English (US)',
    timezone: 'UTC -05:00 Eastern Time',
    currency: 'USD ($)',
    billingEmail: 'billing@example.com'
  });

  const [notifData, setNotifData] = useState({
    email: true,
    push: false,
    billingAlerts: true,
    marketing: false
  });

  const [securityData, setSecurityData] = useState({
    twoFactor: false,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  // console.log(securityData)

  // EDIT PROFILE FUNCTION
  const handleProfileEdit = async () => {
    const { name, bio, profilePic } = profileData
    // const reqBody = { fullname: name, bio } //backend field name is fullname
    // const editResult = await editProfileApi(reqBody)
    // console.log(editResult.data)
    // if(editResult.status === 200){
    //   alert("Details updated successfully")
    // }
    try {
      if (profilePicture) {                                     // IF PICTURE IS BEING UPDATED
        const reqBody = new FormData()
        reqBody.append("fullname", profileData.name);
        reqBody.append("bio", profileData.bio);
        reqBody.append("profilePic", profilePicture);
        const editResult = await editProfileApi(reqBody)
        console.log(editResult)
        if (editResult.status == 200) {
          const updatedUser = editResult.data
          alert("Profile Edit Successfull!")
          // localStorage.setItem("user", JSON.stringify(editResult.data))
          setUser(updatedUser)
        } else {
          alert("Something went wrong")
        }
      }
      else {                                        //PICTURE NOT BEING UPDATED
        const reqBody = { fullname: name, bio }
        const editResult = await editProfileApi(reqBody)
        console.log(editResult)
        if (editResult.status == 200) {
          const updatedUser = editResult.data
          alert("Profile Edit Successfull!")
          // localStorage.setItem("user", JSON.stringify(editResult.data))
          setUser(updatedUser)
        } else {
          alert("Something went wrong")
        }
      }

    } catch (error) {
      alert("Something went wrong")
    }
  }

  //PASSWORD RESET FUNCTION
  const handlePasswordReset = async () => {
    const { currentPassword, newPassword, confirmPassword } = securityData
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Fill all fields!")
      return
    }
    if (newPassword !== confirmPassword) {
      alert("New and Confirm fields do not match")
      return
    }
    const reqBody = { currentPassword, newPassword }
    const resetResult = await resetPasswordApi(reqBody)
    if (resetResult.status === 200) {
      alert("Password reset successfull!")
    }
    else if (resetResult.status === 401) {
      alert("Current Password is incorrect!")
    }

  }

  // Sync tab from URL if present
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab') as TabType;
    if (tab && ['profile', 'account', 'security', 'notifications'].includes(tab)) {
      setActiveTab(tab);
    }
  }, [location.search]);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleDeactivate = async () => {
    setIsDeactivating(true);
    // Simulate server processing
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Perform actual logout and cleanup
    authAPI.logout();
    setIsDeactivating(false);
    setIsDeactivateModalOpen(false);

    // Redirect to login
    window.location.href = '/#/login';
    window.location.reload();
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setProfilePicture(file)
    if (file) {
      const url = URL.createObjectURL(file)
      setPreview(url)
    }
  };

  const tabs: { id: TabType; label: string; icon: any }[] = [
    { id: 'profile', label: 'My Profile', icon: UserIcon },
    { id: 'account', label: 'Account Settings', icon: SettingsIcon },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];
  
  useEffect(() => {
  if (user) {
    setProfileData({
      name: user.fullname || '',
      email: user.email || '',
      bio: user.bio || '',
      profilePic: user.profilePic || '',
    });
  }
}, [user]);
  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-500 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
        <div className="flex items-center gap-4">
          <div className="bg-sky-500 p-3 rounded-xl text-white shadow-lg shadow-sky-100 dark:shadow-sky-900/20">
            <SettingsIcon size={28} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Settings & Account</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Manage your personal information and preferences.</p>
          </div>
        </div>
        {isSaved && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-sm font-bold animate-in zoom-in-95">
            <CheckCircle2 size={16} /> Changes Saved Successfully
          </div>
        )}
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden transition-colors">
        {/* Tabs Navigation */}
        <div className="flex items-center overflow-x-auto border-b border-slate-100 dark:border-slate-800 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-bold transition-all border-b-2 whitespace-nowrap ${activeTab === tab.id
                ? 'border-sky-500 text-sky-600 dark:text-sky-400 bg-sky-50/30 dark:bg-sky-900/10'
                : 'border-transparent text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50/50 dark:hover:bg-slate-800/30'
                }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-8">
          {/* My Profile Tab */}
          {activeTab === 'profile' && (
            <div className="space-y-8 animate-in slide-in-from-left-4 duration-300">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="relative group">
                  <div className="h-32 w-32 rounded-full overflow-hidden border-4 border-white dark:border-slate-800 shadow-xl relative ring-1 ring-slate-200 dark:ring-slate-700">
                    {/* {profileData.avatar ? (
                      <img src={profileData.avatar} alt="Avatar" className="h-full w-full object-cover" />
                    ) : (
                      <div className="h-full w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                        <UserIcon size={48} />
                      </div>
                    )} */}
                    {!profileData?.profilePic ? <img src={preview ? preview : "https://cdn-icons-png.flaticon.com/512/9187/9187604.png"} alt="No image"></img>
                      :
                      <img src={preview ? preview : `${serverUrl}/Images/${profileData.profilePic}`} alt="No image" ></img>
                    }
                  </div>
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 p-2.5 bg-sky-500 text-white rounded-full shadow-lg hover:bg-sky-600 transition-all border-2 border-white dark:border-slate-900 active:scale-90"
                  >
                    <Camera size={18} />
                  </button>
                  <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                </div>
                <div className="flex-1 space-y-4 max-w-xl">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Public Profile</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Manage how others see you in the network.</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Full Name</label>
                      <input
                        type="text"
                        value={profileData.name}
                        onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                          type="email"
                          readOnly
                          value={profileData.email}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-500 dark:text-slate-500 cursor-not-allowed outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Personal Bio</label>
                    <textarea
                      rows={4}
                      value={profileData.bio}
                      onChange={e => setProfileData({ ...profileData, bio: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Account Settings Tab */}
          {activeTab === 'account' && (
            <div className="space-y-8 animate-in slide-in-from-left-4 duration-300">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Preferences</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Tailor the application behavior to your needs.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                      <Globe size={18} />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-200">Language</h4>
                  </div>
                  <select
                    value={accountData.language}
                    onChange={e => setAccountData({ ...accountData, language: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <option>English (US)</option>
                    <option>Spanish (ES)</option>
                    <option>French (FR)</option>
                    <option>German (DE)</option>
                  </select>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                      <Clock size={18} />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-200">Timezone</h4>
                  </div>
                  <select
                    value={accountData.timezone}
                    onChange={e => setAccountData({ ...accountData, timezone: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <option>UTC -05:00 Eastern Time</option>
                    <option>UTC -08:00 Pacific Time</option>
                    <option>UTC +00:00 London</option>
                    <option>UTC +01:00 Berlin</option>
                  </select>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                      <DollarSign size={18} />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-200">Default Currency</h4>
                  </div>
                  <select
                    value={accountData.currency}
                    onChange={e => setAccountData({ ...accountData, currency: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>JPY (¥)</option>
                  </select>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500">
                      <Mail size={18} />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-slate-200">Billing Email</h4>
                  </div>
                  <input
                    type="email"
                    value={accountData.billingEmail}
                    onChange={e => setAccountData({ ...accountData, billingEmail: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 text-slate-700 dark:text-slate-300 font-medium"
                    placeholder="billing@example.com"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-8 animate-in slide-in-from-left-4 duration-300">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Change Password</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Keep your account secure with a strong password.</p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Current Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        onChange={(e) => { setSecurityData({ ...securityData, currentPassword: e.target.value }) }}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">New Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="••••••••"
                          onChange={(e) => { setSecurityData({ ...securityData, newPassword: e.target.value }) }}
                          className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                        />
                        <button
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-500 transition-colors"
                        >
                          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider ml-1">Confirm New Password</label>
                      <input
                        type="password"
                        placeholder="••••••••"
                        onChange={(e) => { setSecurityData({ ...securityData, confirmPassword: e.target.value }) }}
                        className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-sky-500 outline-none transition-all"
                      />
                    </div>
                    <button onClick={handlePasswordReset} className="flex items-center gap-2 px-6 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all active:scale-95 text-sm">
                      <RefreshCw size={16} /> Update Password
                    </button>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Advanced Security</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Additional layers to protect your account.</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-sky-50 dark:bg-sky-900/10 border border-sky-100 dark:border-sky-900/20 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-white dark:bg-slate-900 rounded-lg text-sky-500 shadow-sm">
                          <Smartphone size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-sky-900 dark:text-sky-300">Two-Factor Auth</p>
                          <p className="text-xs text-sky-700/60 dark:text-sky-400/60">Receive a code via SMS or App.</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setSecurityData({ ...securityData, twoFactor: !securityData.twoFactor })}
                        className={`w-12 h-6 rounded-full transition-colors relative ${securityData.twoFactor ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${securityData.twoFactor ? 'left-7' : 'left-1'}`}></div>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Active Sessions</h4>
                    <div className="space-y-2">
                      <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400">
                            <Globe size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-slate-200">Chrome on macOS</p>
                            <p className="text-[10px] text-slate-400">Last active: 2 mins ago • IP: 192.168.1.1</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter">Current</span>
                      </div>
                      <div className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg text-slate-400">
                            <Smartphone size={18} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-slate-200">Mobile App on iOS</p>
                            <p className="text-[10px] text-slate-400">Last active: 4 hours ago • London, UK</p>
                          </div>
                        </div>
                        <button className="text-[10px] font-black text-red-400 hover:text-red-500 uppercase tracking-tighter opacity-0 group-hover:opacity-100 transition-opacity">Revoke</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-8 animate-in slide-in-from-left-4 duration-300">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">Communications</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Manage how you stay informed about your account.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: 'email', label: 'Email Notifications', desc: 'Receive important account summaries via email.', state: notifData.email },
                  { id: 'push', label: 'Push Notifications', desc: 'Desktop and browser real-time alerts.', state: notifData.push },
                  { id: 'billingAlerts', label: 'Billing Alerts', desc: 'Notifications about invoices and payments.', state: notifData.billingAlerts },
                  { id: 'marketing', label: 'Marketing Offers', desc: 'News about features and special deals.', state: notifData.marketing },
                ].map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="max-w-[80%]">
                      <p className="font-bold text-slate-900 dark:text-slate-200">{item.label}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                    <button
                      onClick={() => setNotifData(prev => ({ ...prev, [item.id]: !prev[item.id as keyof typeof notifData] }))}
                      className={`w-12 h-6 rounded-full transition-colors relative flex-shrink-0 ${item.state ? 'bg-sky-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.state ? 'left-7' : 'left-1'}`}></div>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={handleProfileEdit}
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-10 rounded-xl transition-all shadow-lg shadow-sky-100 dark:shadow-sky-900/20 active:scale-95"
              >
                Save Changes
              </button>
              <button
                onClick={() => window.location.reload()}
                className="text-slate-500 dark:text-slate-400 font-bold py-3 px-6 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
              >
                Reset
              </button>
            </div>

            {activeTab !== 'notifications' && (
              <button className="flex items-center gap-2 text-sm font-bold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/10 px-4 py-2 rounded-lg transition-colors">
                <Trash2 size={16} /> Delete Data
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50/30 dark:bg-red-900/5 rounded-2xl border-2 border-red-100 dark:border-red-900/20 overflow-hidden shadow-sm transition-colors mt-8">
        <div className="p-6 border-b border-red-100 dark:border-red-900/30 bg-white dark:bg-slate-900">
          <div className="flex items-center gap-2 mb-1">
            <ShieldAlert size={18} className="text-red-500 dark:text-red-400" />
            <h3 className="text-xl font-bold text-red-600 dark:text-red-500 uppercase tracking-tighter">Danger Zone</h3>
          </div>
          <p className="text-sm text-red-400 dark:text-red-600 font-medium italic">Deleting your account is permanent. All subscription data will be lost.</p>
        </div>

        <div className="p-8">
          <div className="flex flex-col sm:flex-row items-center justify-between p-6 border-2 border-red-100 dark:border-red-900/20 rounded-2xl bg-white dark:bg-slate-900/50 gap-6">
            <div className="text-center sm:text-left">
              <p className="text-lg font-bold text-slate-900 dark:text-slate-100">Deactivate BillingFlow Account</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">Once deactivated, you will lose access to all providers and billing history.</p>
            </div>
            <button
              onClick={() => setIsDeactivateModalOpen(true)}
              className="whitespace-nowrap bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-red-100 dark:shadow-red-900/20 active:scale-95"
            >
              Deactivate Account
            </button>
          </div>
        </div>
      </div>

      {/* Deactivate Account Confirmation Modal */}
      {isDeactivateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => !isDeactivating && setIsDeactivateModalOpen(false)}
          ></div>

          <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 text-center">
              <div className="mx-auto w-20 h-20 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center mb-6">
                <AlertTriangle size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">Are you absolutely sure?</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                This action cannot be undone. All your billing data, invoices, and provider integrations will be
                <span className="text-red-600 dark:text-red-400 font-bold"> permanently deleted</span>.
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={handleDeactivate}
                  disabled={isDeactivating}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-red-100 dark:shadow-red-900/20 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-70"
                >
                  {isDeactivating ? <Loader2 size={20} className="animate-spin" /> : 'Yes, Delete Everything'}
                </button>
                <button
                  onClick={() => setIsDeactivateModalOpen(false)}
                  disabled={isDeactivating}
                  className="w-full bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400 font-bold py-4 rounded-2xl transition-all border border-slate-200 dark:border-slate-700 active:scale-95"
                >
                  No, Keep My Account
                </button>
              </div>
            </div>

            {!isDeactivating && (
              <button
                onClick={() => setIsDeactivateModalOpen(false)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all"
              >
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
