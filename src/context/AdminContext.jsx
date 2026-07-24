import { createContext, useContext, useState, useCallback } from 'react';
import {
  getAdminData, saveAdminData, updateSection, addItem, deleteItem,
  loginAdmin, logoutAdmin, isAdminLoggedIn, getStudentQueries, updateQueryStatus,
  exportBackup, importBackup,
} from '../services/adminStorage';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [data, setData] = useState(getAdminData());
  const [authenticated, setAuthenticated] = useState(isAdminLoggedIn());
  const [queries, setQueries] = useState(getStudentQueries());

  const refresh = useCallback(() => {
    setData(getAdminData());
    setQueries(getStudentQueries());
  }, []);

  const login = (email, password) => {
    const ok = loginAdmin(email, password);
    if (ok) setAuthenticated(true);
    return ok;
  };

  const logout = () => {
    logoutAdmin();
    setAuthenticated(false);
  };

  const update = (section, items) => {
    const d = updateSection(section, items);
    setData(d);
  };

  const add = (section, item) => {
    const d = addItem(section, item);
    setData(d);
  };

  const remove = (section, id) => {
    const d = deleteItem(section, id);
    setData(d);
  };

  const saveSettings = (settings) => {
    const d = { ...data, settings: { ...data.settings, ...settings } };
    saveAdminData(d);
    setData(d);
  };

  const saveSEO = (seo) => {
    const d = { ...data, seo: { ...data.seo, ...seo } };
    saveAdminData(d);
    setData(d);
  };

  const saveChatbotKB = (kb) => {
    const d = { ...data, chatbotKB: kb };
    saveAdminData(d);
    setData(d);
  };

  const resolveQuery = (id, status) => {
    updateQueryStatus(id, status);
    setQueries(getStudentQueries());
  };

  const backup = () => exportBackup();

  const restore = (json) => {
    const ok = importBackup(json);
    if (ok) refresh();
    return ok;
  };

  return (
    <AdminContext.Provider
      value={{
        data, authenticated, queries,
        login, logout, refresh, update, add, remove,
        saveSettings, saveSEO, saveChatbotKB, resolveQuery, backup, restore,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => useContext(AdminContext);
