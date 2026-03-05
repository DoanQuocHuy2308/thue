"use client";

import React, { useState, useEffect } from "react";
import { Search, RefreshCw, Home, ShieldCheck, MapPin, User, FileText, Star, AlertOctagon, Receipt, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function TaxSearchPortal() {
  const [activeTab, setActiveTab] = useState<"organization" | "individual">("organization");
  const [captchaText, setCaptchaText] = useState("pe8c4");
  const [showResults, setShowResults] = useState(false);

  const generateCaptcha = () => {
    const chars = "abcdefghjkmnpqrstuvwxyz23456789";
    let result = "";
    for (let i = 0; i < 5; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  useEffect(() => {
    setShowResults(false);
    generateCaptcha();
  }, [activeTab]);

  const handleSearch = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setShowResults(false);
    generateCaptcha();
  };

  // Mock Data arrays based on Tabs
  const mockResultOrganization = {
    taxCode: "0100686174",
    name: "CÔNG TY CỔ PHẦN FPT",
    address: "Số 10 Phạm Văn Bạch, Phường Dịch Vọng, Quận Cầu Giấy, TP Hà Nội",
    representative: "Nguyễn Văn Khoa",
    status: "Đang hoạt động (đã được cấp GCN ĐKT)",
    managingTaxDept: "Cục Thuế TP Hà Nội",
    dateOfIssue: "13/05/2002",
  };

  const mockResultIndividual = {
    taxCode: "0309192473",
    name: "HOÀNG VĂN TUYÊN",
    address: "Tiên Tiến, Hưng Yên",
    representative: "Hoàng Văn Tuyên",
    status: "Đang hoạt động (đã được cấp GCN ĐKT)",
    managingTaxDept: "Chi cục Thuế huyện Văn Lâm",
    dateOfIssue: "10/10/2012",
  };

  const currentMockResult = activeTab === "organization" ? mockResultOrganization : mockResultIndividual;

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 font-sans selection:bg-red-500/30">
      {/* Premium Hero Header */}
      <header className="relative w-full h-[180px] sm:h-[200px] overflow-hidden bg-gradient-to-r from-red-900 via-red-800 to-red-900 shadow-xl">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        <div className="absolute -right-32 -top-32 w-[500px] h-[500px] bg-yellow-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse"></div>

        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between relative z-10">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 bg-white rounded-full shadow-[0_0_40px_rgba(250,204,21,0.3)] flex items-center justify-center p-2 border-4 border-yellow-500/20">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <Star className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-white drop-shadow-md relative z-10" />
              </div>
            </div>
            <div className="flex flex-col drop-shadow-lg">
              <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-400 to-yellow-600 tracking-tight uppercase">
                Thuế Việt Nam
              </h1>
              <p className="text-red-100/90 font-semibold text-sm sm:text-lg tracking-[0.2em] uppercase mt-1 sm:mt-2">
                Cục Thuế - Bộ Tài Chính
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Red Navbar */}
      <nav className="w-full bg-gradient-to-r from-red-700 to-red-600 shadow-md border-b border-red-800/80 backdrop-blur-sm sticky top-0 z-50 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 sm:gap-2 w-max sm:w-auto">
          <Link href="/">
            <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white font-bold bg-black/20 border-b-2 border-yellow-400 cursor-pointer text-sm sm:text-base">
              <Home className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
              Trang chủ
            </div>
          </Link>
          <Link href="/tra-cuu-no-thue">
            <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white/90 font-medium hover:bg-black/10 transition-colors cursor-pointer text-sm sm:text-base hover:text-white">
              <AlertOctagon className="w-4 h-4 sm:w-5 sm:h-5" />
              Tra cứu nợ thuế
            </div>
          </Link>
          <Link href="/tra-cuu-hoa-don">
            <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white/90 font-medium hover:bg-black/10 transition-colors cursor-pointer text-sm sm:text-base hover:text-white">
              <Receipt className="w-4 h-4 sm:w-5 sm:h-5" />
              Tra cứu hóa đơn điện tử
            </div>
          </Link>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-16 flex-1 w-full flex flex-col items-center">
        <div className="w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 ring-1 ring-black/5">
          {/* Form Header */}
          <div className="bg-gradient-to-r from-red-800 to-red-600 p-6 sm:p-8 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-black/10 to-transparent"></div>
            <Search className="text-yellow-400 w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md relative z-10" />
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide relative z-10">
              Tra cứu thông tin người nộp Thuế
            </h2>
          </div>

          <div className="p-6 sm:p-10 text-zinc-800 dark:text-zinc-200">
            {/* Tabs */}
            <div className="flex flex-col sm:flex-row gap-2 p-1.5 bg-zinc-100 dark:bg-zinc-950/50 rounded-2xl mb-12 sm:w-fit border border-zinc-200/50 dark:border-zinc-800 shadow-inner">
              <button
                onClick={() => setActiveTab("organization")}
                className={`flex-1 px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${activeTab === "organization"
                  ? "bg-white dark:bg-zinc-800 text-red-700 dark:text-red-400 shadow-[0_2px_10px_rgba(0,0,0,0.05)] ring-1 ring-black/5"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
              >
                Thông tin về người nộp thuế
              </button>
              <button
                onClick={() => setActiveTab("individual")}
                className={`flex-1 px-6 sm:px-8 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 ${activeTab === "individual"
                  ? "bg-white dark:bg-zinc-800 text-red-700 dark:text-red-400 shadow-[0_2px_10px_rgba(0,0,0,0.05)] ring-1 ring-black/5"
                  : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
              >
                Thông tin về người nộp thuế TNCN
              </button>
            </div>

            {/* Forms Section */}
            {!showResults && (
              <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {activeTab === "organization" ? (
                  <>
                    {/* Organization Form */}
                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-lg text-red-600 dark:text-red-400">
                          <FileText className="w-5 h-5" />
                        </div>
                        Mã số thuế
                        <span className="text-red-500 text-lg">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-red-500/20 focus:border-red-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập mã số thuế..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                          <User className="w-5 h-5" />
                        </div>
                        Tên tổ chức cá nhân nộp thuế
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập tên tổ chức hoặc cá nhân..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg text-emerald-600 dark:text-emerald-400">
                          <MapPin className="w-5 h-5" />
                        </div>
                        Địa chỉ trụ sở kinh doanh
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập địa chỉ..."
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Individual (TNCN) Form */}
                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-red-50 dark:bg-red-900/20 p-2 rounded-lg text-red-600 dark:text-red-400">
                          <FileText className="w-5 h-5" />
                        </div>
                        Mã số thuế
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-red-500/20 focus:border-red-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập mã số thuế..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-blue-50 dark:bg-blue-900/20 p-2 rounded-lg text-blue-600 dark:text-blue-400">
                          <User className="w-5 h-5" />
                        </div>
                        Họ và tên
                        <span className="text-red-500 text-lg">*</span>
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập họ và tên..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-emerald-50 dark:bg-emerald-900/20 p-2 rounded-lg text-emerald-600 dark:text-emerald-400">
                          <MapPin className="w-5 h-5" />
                        </div>
                        Địa chỉ
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập địa chỉ..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                      <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                        <div className="bg-purple-50 dark:bg-purple-900/20 p-2 rounded-lg text-purple-600 dark:text-purple-400">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        Số CMND/Căn cước
                      </label>
                      <input
                        type="text"
                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                        placeholder="Nhập số thẻ..."
                      />
                    </div>
                  </>
                )}

                {/* Common Fields */}
                <div className="py-2">
                  <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6 pb-2">
                  <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                    <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    Mã xác nhận
                    <span className="text-red-500 text-lg">*</span>
                  </label>
                  <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                    <input
                      type="text"
                      className="w-40 sm:w-48 bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all shadow-inner font-mono text-center tracking-[0.3em] uppercase font-bold text-xl"
                      placeholder="-----"
                      maxLength={5}
                    />
                    <div
                      onClick={generateCaptcha}
                      title="Nhấn để đổi mã xác nhận khác"
                      className="relative overflow-hidden rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 h-[60px] w-40 sm:w-48 flex items-center justify-center select-none shadow-inner group cursor-pointer hover:border-red-400 dark:hover:border-red-600 transition-colors"
                    >
                      <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] mix-blend-multiply dark:mix-blend-overlay"></div>
                      <div className="absolute w-[150%] h-0.5 bg-red-500/40 transform rotate-[15deg] mix-blend-multiply dark:mix-blend-screen"></div>
                      <div className="absolute w-[150%] h-0.5 bg-blue-500/40 transform -rotate-[10deg] translate-y-3 mix-blend-multiply dark:mix-blend-screen"></div>
                      <div className="absolute w-[150%] h-0.5 bg-green-500/30 transform rotate-[-20deg] -translate-y-2 mix-blend-multiply dark:mix-blend-screen"></div>
                      <span className="relative z-10 text-3xl font-black tracking-widest text-zinc-800 dark:text-zinc-200 transform -skew-x-[15deg] blur-[0.3px] drop-shadow-md py-1 group-hover:scale-105 transition-transform">
                        {captchaText}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 border-t border-zinc-100 dark:border-zinc-800 pt-10">
                  <button
                    type="button"
                    onClick={handleSearch}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-4 bg-gradient-to-r from-red-700 to-red-600 text-white rounded-2xl font-bold text-lg shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:shadow-[0_15px_40px_rgba(220,38,38,0.4)] hover:-translate-y-1 transition-all duration-300 active:translate-y-0 active:scale-95 group"
                  >
                    <Search className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                    Tra cứu
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-2 border-zinc-200 dark:border-zinc-700 rounded-2xl font-bold text-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:-translate-y-1 transition-all duration-300 active:translate-y-0 active:scale-95 group"
                  >
                    <RefreshCw className="w-6 h-6 group-hover:-rotate-90 transition-transform duration-500" />
                    Nhập lại
                  </button>
                </div>

                <div className="mt-10 mx-auto max-w-2xl bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 border border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400 rounded-xl p-5 text-sm sm:text-base font-medium flex items-center justify-center gap-3 shadow-sm transform transition-all duration-500 opacity-100 translate-y-0">
                  <span className="text-xl animate-bounce">💡</span>
                  <p>
                    Lưu ý: Sử dụng font Unicode (TCVN:6909:2001 dạng dựng sẵn) để nhập tiếng Việt có dấu.
                  </p>
                </div>
              </div>
            )}

            {/* Search Results Display */}
            {showResults && (
              <div className="mt-4 w-full animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-white dark:bg-zinc-900 shadow-xl">
                  {/* Results Header */}
                  <div className="bg-zinc-50 dark:bg-zinc-950/50 p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
                    <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full text-green-600 dark:text-green-400">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
                        Thông tin hồ sơ thuế
                      </h3>
                      <p className="text-sm text-zinc-500 flex items-center gap-2">
                        Đang xem thông tin của: <span className="font-bold text-red-600 dark:text-red-400">{currentMockResult.taxCode}</span>
                      </p>
                    </div>
                  </div>

                  {/* Results Table/Grid */}
                  <div className="p-0">
                    <div className="grid grid-cols-1">
                      {/* Row 1 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          Mã số thuế
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2 font-bold text-red-700 dark:text-red-500 text-lg">
                          {currentMockResult.taxCode}
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          {activeTab === "organization" ? "Tên tổ chức/cá nhân" : "Tên người nộp thuế"}
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2 font-bold text-zinc-900 dark:text-zinc-100 uppercase">
                          {currentMockResult.name}
                        </div>
                      </div>

                      {/* Row 3 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          Địa chỉ
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2 text-zinc-800 dark:text-zinc-200">
                          {currentMockResult.address}
                        </div>
                      </div>

                      {/* Row 4 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          Người đại diện pháp luật
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2 text-zinc-800 dark:text-zinc-200 font-medium">
                          {currentMockResult.representative}
                        </div>
                      </div>

                      {/* Row 5 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          Cơ quan thuế quản lý
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2 text-zinc-800 dark:text-zinc-200">
                          {currentMockResult.managingTaxDept}
                        </div>
                      </div>

                      {/* Row 6 */}
                      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                        <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                          Ghi chú
                        </div>
                        <div className="p-4 md:p-6 md:col-span-2">
                          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-sm font-medium">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                            {currentMockResult.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions for Results View */}
                  <div className="bg-zinc-50 dark:bg-zinc-950/50 p-6 border-t border-zinc-200 dark:border-zinc-800 flex justify-center">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex items-center justify-center gap-3 px-8 py-3 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-2 border-zinc-200 dark:border-zinc-700 rounded-xl font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all duration-300"
                    >
                      <RefreshCw className="w-5 h-5" />
                      Tra cứu mới
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-zinc-200/50 dark:bg-zinc-900 border-t border-zinc-300 dark:border-zinc-800 py-12 mt-auto">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-zinc-600 dark:text-zinc-400 space-y-3 relative">
          <div className="absolute left-1/2 -top-12 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>

          <p className="font-bold text-zinc-900 dark:text-zinc-100 text-lg mb-6 tracking-wide">
            Thuế Việt Nam - Trang thông tin điện tử của Cục Thuế
          </p>
          <p className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
            Cơ quan chủ quản: Bộ Tài chính - Số giấy phép: 207/GP-BC ngày 14/05/2004 do Cục Báo chí - Bộ VHTT cấp
          </p>
          <p className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
            Địa chỉ: Số 1A Nguyễn Công Trứ, Phường Hai Bà Trưng, Thành phố Hà Nội | Điện thoại: (024) 39712310 | Fax: (024) 39712286
          </p>
          <p className="italic mt-6 text-xs text-zinc-500 dark:text-zinc-500 pt-6 border-t border-zinc-300 dark:border-zinc-800/50 inline-block px-10">
            Ghi rõ nguồn "http://www.gdt.gov.vn" khi phát hành thông tin từ website này
          </p>
        </div>
      </footer>
    </div>
  );
}
