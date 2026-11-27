import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => readJson('currentUser', null));
  const [submissions, setSubmissions] = useState(() => readJson('taskSubmissions', []));

  function login(emailOrUsername, password) {
    const users = readJson('users', []);
    const user = users.find(
      (u) =>
        (u.email === emailOrUsername || u.username === emailOrUsername) &&
        u.password === password
    );

    if (!user) {
      return { ok: false, message: 'Invalid email/username or password!' };
    }

    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return { ok: true, user };
  }

  function signup({ name, username, email, phone, password, confirmPassword }) {
    if (password !== confirmPassword) {
      return { ok: false, message: 'Passwords do not match!' };
    }
    if (password.length < 6) {
      return { ok: false, message: 'Password must be at least 6 characters long!' };
    }

    const users = readJson('users', []);
    if (users.some((u) => u.email === email)) {
      return { ok: false, message: 'User with this email already exists!' };
    }
    if (users.some((u) => u.username === username)) {
      return { ok: false, message: 'Username is already taken!' };
    }

    const newUser = {
      id: Date.now(),
      name,
      username,
      email,
      phone,
      password,
      profileImage: null,
      joinDate: new Date().toISOString(),
    };

    const updatedUsers = [...users, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return { ok: true, user: newUser };
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  }

  function requestPasswordReset(emailOrUsername, method = 'otp') {
    const query = emailOrUsername.trim().toLowerCase();
    if (!query) {
      return { ok: false, message: 'Please enter your email or username.' };
    }
    const users = readJson('users', []);
    const user = users.find(
      (u) =>
        u.email?.toLowerCase() === query || u.username?.toLowerCase() === query
    );
    if (!user) {
      return { ok: false, message: 'No account found with that email or username.' };
    }

    const [localPart, domain] = (user.email || 'user@academy.dev').split('@');
    const maskedEmail = `${localPart.slice(0, 2)}***@${domain}`;

    if (method === 'link') {
      const token = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
      try {
        sessionStorage.setItem(
          'wda-reset-token',
          JSON.stringify({ email: user.email, token })
        );
      } catch {
        // ignore sessionStorage errors
      }
      const resetPath = `/login?resetToken=${encodeURIComponent(token)}&account=${encodeURIComponent(user.email)}`;
      console.info('[Web Dev Academy] Password reset link (dev preview):', resetPath);
      return {
        ok: true,
        method: 'link',
        maskedEmail,
        message: `A password reset link has been sent to ${maskedEmail}. Check your inbox.`,
      };
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    try {
      sessionStorage.setItem(
        'wda-reset-otp',
        JSON.stringify({ email: user.email, otp })
      );
    } catch {
      // ignore sessionStorage errors
    }
    console.info('[Web Dev Academy] Password reset OTP (dev preview):', otp);
    return {
      ok: true,
      method: 'otp',
      maskedEmail,
      message: `A 6-digit verification OTP has been sent to ${maskedEmail}.`,
    };
  }

  function verifyPasswordOtp(otpInput) {
    try {
      const raw = sessionStorage.getItem('wda-reset-otp');
      if (!raw) {
        return { ok: false, message: 'No active OTP request found. Please send an OTP first.' };
      }
      const record = JSON.parse(raw);
      if (String(otpInput).trim() !== String(record.otp)) {
        return { ok: false, message: 'Invalid OTP code. Please check your email and try again.' };
      }
      return { ok: true, message: 'OTP verified! You can now set a new password.' };
    } catch {
      return { ok: false, message: 'Could not verify OTP. Please try again.' };
    }
  }

  function verifyResetToken(tokenInput) {
    try {
      const raw = sessionStorage.getItem('wda-reset-token');
      if (!raw) return { ok: false };
      const record = JSON.parse(raw);
      if (String(tokenInput) !== String(record.token)) return { ok: false };
      return { ok: true, email: record.email };
    } catch {
      return { ok: false };
    }
  }

  function resetPassword(emailOrUsername, newPassword) {
    const query = emailOrUsername.trim().toLowerCase();
    if (!query) {
      return { ok: false, message: 'Please enter your email or username.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters.' };
    }
    const users = readJson('users', []);
    const idx = users.findIndex(
      (u) =>
        u.email?.toLowerCase() === query || u.username?.toLowerCase() === query
    );
    if (idx === -1) {
      return { ok: false, message: 'No account found with that email or username.' };
    }
    const updatedUsers = users.map((u, i) =>
      i === idx ? { ...u, password: newPassword } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    try {
      sessionStorage.removeItem('wda-reset-otp');
      sessionStorage.removeItem('wda-reset-token');
    } catch {
      // ignore
    }
    return { ok: true, message: 'Password updated! You can now sign in.' };
  }

  function changePassword(currentPassword, newPassword) {
    if (!currentUser) return { ok: false, message: 'You must be logged in.' };
    if (currentPassword !== currentUser.password) {
      return { ok: false, message: 'Current password is incorrect.' };
    }
    if (!newPassword || newPassword.length < 6) {
      return { ok: false, message: 'New password must be at least 6 characters.' };
    }
    updateProfile({ password: newPassword });
    return { ok: true, message: 'Password changed successfully!' };
  }

  function updateProfile(updates) {
    if (!currentUser) return { ok: false };
    const updatedUser = { ...currentUser, ...updates };
    setCurrentUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    const users = readJson('users', []);
    const updatedUsers = users.map((u) =>
      u.id === currentUser.id ? updatedUser : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    return { ok: true, user: updatedUser };
  }

  function addSubmission({ taskId, classNumber, fileName, fileSize, notes }) {
    if (!currentUser) return null;
    const existing = submissions.find(
      (s) =>
        s.studentEmail === currentUser.email &&
        String(s.taskId) === String(taskId) &&
        String(s.classNumber) === String(classNumber)
    );
    if (existing) return existing;

    const marks = 85 + ((Number(classNumber) * 7 + Number(taskId) * 3) % 15);
    const submission = {
      id: Date.now(),
      taskId,
      classNumber,
      studentName: currentUser.name,
      studentEmail: currentUser.email,
      fileName,
      fileSize,
      notes,
      marks,
      status: 'Graded',
      submissionDate: new Date().toISOString(),
    };
    const nextSubmissions = [...submissions, submission];
    setSubmissions(nextSubmissions);
    localStorage.setItem('taskSubmissions', JSON.stringify(nextSubmissions));
    return submission;
  }

  const userSubmissions = currentUser
    ? submissions
        .filter((sub) => sub.studentEmail === currentUser.email)
        .map((sub) => ({
          ...sub,
          marks:
            typeof sub.marks === 'number'
              ? sub.marks
              : 85 + ((Number(sub.classNumber) * 7 + Number(sub.taskId) * 3) % 15),
          status: sub.status || 'Graded',
        }))
    : [];

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        userSubmissions,
        allSubmissions: submissions,
        login,
        signup,
        logout,
        requestPasswordReset,
        verifyPasswordOtp,
        verifyResetToken,
        resetPassword,
        changePassword,
        updateProfile,
        addSubmission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
