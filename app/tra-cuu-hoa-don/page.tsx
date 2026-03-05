"use client";

import React, { useState, useEffect } from "react";
import { Search, RefreshCw, Home, AlertOctagon, FileText, CheckCircle2, ShieldCheck, Receipt, Hash, Calendar, Layers, Star } from "lucide-react";
import Link from "next/link";

export default function InvoiceSearch() {
    const [captchaText, setCaptchaText] = useState("x9y4z");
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

    const handleSearch = () => {
        setShowResults(true);
    };

    const handleReset = () => {
        setShowResults(false);
        generateCaptcha();
    };

    // Mock Data for Invoice Result
    const mockInvoiceResult = {
        mstSeller: "0100686174",
        sellerName: "CÔNG TY CỔ PHẦN FPT",
        invoiceSymbol: "1C23TAA",
        invoiceNumber: "0001234",
        invoiceDate: "05/03/2026",
        totalAmount: "25.500.000 VNĐ",
        taxAmount: "2.550.000 VNĐ",
        status: "Hợp lệ - Đã cấp mã CQT",
        authCode: "001A89B2-CDEF-4567-89AB-CDEF01234567"
    };

    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 font-sans selection:bg-blue-500/30">
            {/* Premium Hero Header - Blue/Indigo gradient for Trust/Verification context */}
            <header className="relative w-full h-[180px] sm:h-[200px] overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-900 shadow-xl">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
                <div className="absolute -right-32 -top-32 w-[500px] h-[500px] bg-cyan-500 rounded-full mix-blend-screen filter blur-[100px] opacity-40 animate-pulse"></div>

                <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-4 sm:gap-6">
                        <div className="relative w-20 h-20 sm:w-28 sm:h-28 bg-white rounded-full shadow-[0_0_40px_rgba(56,189,248,0.3)] flex items-center justify-center p-2 border-4 border-cyan-500/20">
                            <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                                <Star className="w-8 h-8 sm:w-12 sm:h-12 text-white fill-white drop-shadow-md relative z-10" />
                            </div>
                        </div>
                        <div className="flex flex-col drop-shadow-lg">
                            <h1 className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-cyan-200 via-blue-400 to-indigo-500 tracking-tight uppercase">
                                Hóa Đơn Điện Tử
                            </h1>
                            <p className="text-blue-100/90 font-semibold text-sm sm:text-lg tracking-[0.2em] uppercase mt-1 sm:mt-2">
                                Tổng Cục Thuế - Bộ Tài Chính
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navbar with Links */}
            <nav className="w-full bg-gradient-to-r from-blue-700 to-indigo-600 shadow-md border-b border-indigo-800/80 backdrop-blur-sm sticky top-0 z-50 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 sm:gap-2 w-max sm:w-auto">
                    <Link href="/">
                        <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white/90 font-medium hover:bg-black/10 transition-colors cursor-pointer text-sm sm:text-base hover:text-white">
                            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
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
                        <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white font-bold bg-black/20 border-b-2 border-cyan-400 cursor-pointer text-sm sm:text-base">
                            <Receipt className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                            Tra cứu hóa đơn điện tử
                        </div>
                    </Link>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="max-w-5xl mx-auto px-4 py-8 sm:py-16 flex-1 w-full flex flex-col items-center">
                <div className="w-full bg-white dark:bg-zinc-900 rounded-3xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 ring-1 ring-black/5">
                    {/* Form Header */}
                    <div className="bg-gradient-to-r from-blue-700 to-indigo-600 p-6 sm:p-8 flex items-center gap-4 relative overflow-hidden">
                        <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-black/10 to-transparent"></div>
                        <Receipt className="text-cyan-300 w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md relative z-10" />
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide relative z-10">
                            Tra cứu hóa đơn điện tử theo số hóa đơn
                        </h2>
                    </div>

                    <div className="p-6 sm:p-10 text-zinc-800 dark:text-zinc-200">
                        {/* Descriptive Alert */}
                        <div className="mb-10 mx-auto max-w-3xl bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 rounded-2xl p-5 flex items-start gap-4">
                            <ShieldCheck className="w-6 h-6 text-blue-600 dark:text-blue-500 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <h4 className="font-bold text-blue-800 dark:text-blue-400">Tra cứu tính hợp lệ của hóa đơn</h4>
                                <p className="text-sm sm:text-base text-blue-900/80 dark:text-blue-300/80">
                                    Sử dụng công cụ này để xác thực hóa đơn điện tử đã được cơ quan thuế cấp mã hay chưa. Vui lòng nhập đầy đủ các thông tin bắt buộc có dấu (*).
                                </p>
                            </div>
                        </div>

                        {/* Form Section */}
                        {!showResults && (
                            <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                                    {/* Left Column */}
                                    <div className="space-y-6 sm:space-y-8">
                                        <div className="space-y-3">
                                            <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm flex items-center gap-2">
                                                <FileText className="w-4 h-4 text-blue-500" />
                                                Mã số thuế bên bán <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-zinc-400"
                                                placeholder="Nhập MST người bán"
                                            />
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm flex items-center gap-2">
                                                <Layers className="w-4 h-4 text-indigo-500" />
                                                Ký hiệu hóa đơn <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium uppercase placeholder:text-zinc-400"
                                                placeholder="VD: 1C23TTA"
                                            />
                                        </div>
                                    </div>

                                    {/* Right Column */}
                                    <div className="space-y-6 sm:space-y-8">
                                        <div className="space-y-3">
                                            <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm flex items-center gap-2">
                                                <Hash className="w-4 h-4 text-cyan-500" />
                                                Số hóa đơn <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-cyan-500/20 focus:border-cyan-500 transition-all font-medium placeholder:text-zinc-400"
                                                placeholder="Nhập số hóa đơn"
                                            />
                                        </div>

                                        <div className="space-y-3">
                                            <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-blue-500" />
                                                Tổng tiền thuế (Tùy chọn)
                                            </label>
                                            <input
                                                type="text"
                                                className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-xl px-4 py-3 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium placeholder:text-zinc-400"
                                                placeholder="Tổng số tiền thuế..."
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="py-2">
                                    <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800"></div>
                                </div>

                                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 pb-2">
                                    <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 w-[200px]">
                                        <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                                            <ShieldCheck className="w-5 h-5" />
                                        </div>
                                        Mã xác nhận
                                        <span className="text-red-500 text-lg">*</span>
                                    </label>
                                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 flex-1">
                                        <input
                                            type="text"
                                            className="w-40 sm:w-48 bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-amber-500/20 focus:border-amber-500 transition-all shadow-inner font-mono text-center tracking-[0.3em] uppercase font-bold text-xl"
                                            placeholder="-----"
                                            maxLength={5}
                                        />
                                        <div
                                            onClick={generateCaptcha}
                                            title="Nhấn để đổi mã xác nhận khác"
                                            className="relative overflow-hidden rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 h-[60px] w-40 sm:w-48 flex items-center justify-center select-none shadow-inner group cursor-pointer hover:border-blue-400 dark:hover:border-blue-600 transition-colors"
                                        >
                                            <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] mix-blend-multiply dark:mix-blend-overlay"></div>
                                            <div className="absolute w-[150%] h-0.5 bg-blue-500/40 transform rotate-[15deg] mix-blend-multiply dark:mix-blend-screen"></div>
                                            <div className="absolute w-[150%] h-0.5 bg-indigo-500/40 transform -rotate-[10deg] translate-y-3 mix-blend-multiply dark:mix-blend-screen"></div>
                                            <span className="relative z-10 text-3xl font-black tracking-widest text-zinc-800 dark:text-zinc-200 transform -skew-x-[15deg] blur-[0.3px] drop-shadow-md py-1 group-hover:scale-105 transition-transform">
                                                {captchaText}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 border-t border-zinc-100 dark:border-zinc-800 pt-10">
                                    <button
                                        type="button"
                                        onClick={handleSearch}
                                        className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-4 bg-gradient-to-r from-blue-700 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-[0_10px_30px_rgba(59,130,246,0.3)] hover:shadow-[0_15px_40px_rgba(59,130,246,0.4)] hover:-translate-y-1 transition-all duration-300 active:translate-y-0 active:scale-95 group"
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
                            </div>
                        )}

                        {/* Search Results Display */}
                        {showResults && (
                            <div className="mt-4 w-full animate-in fade-in slide-in-from-bottom-8 duration-500 max-w-4xl mx-auto">
                                <div className="w-full rounded-2xl border-2 border-blue-200 dark:border-blue-900/50 overflow-hidden bg-white dark:bg-zinc-900 shadow-xl shadow-blue-500/10">
                                    {/* Results Header */}
                                    <div className="bg-blue-50 dark:bg-blue-950/30 p-6 border-b border-blue-100 dark:border-blue-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-xl text-blue-600 dark:text-blue-400">
                                                <CheckCircle2 className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-blue-700 dark:text-blue-400 uppercase">
                                                    Hóa đơn hợp lệ
                                                </h3>
                                                <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-2 mt-1">
                                                    Trạng thái: <span className="font-semibold text-zinc-900 dark:text-zinc-200">{mockInvoiceResult.status}</span>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Results Data Grid */}
                                    <div className="p-0">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                                            {/* Left Block */}
                                            <div className="md:border-r border-zinc-100 dark:border-zinc-800">
                                                <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Mã số thuế người bán</div>
                                                    <div className="font-bold text-blue-700 dark:text-blue-400 text-lg">{mockInvoiceResult.mstSeller}</div>
                                                </div>
                                                <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Tên người bán</div>
                                                    <div className="font-bold text-zinc-900 dark:text-zinc-100 uppercase">{mockInvoiceResult.sellerName}</div>
                                                </div>
                                                <div className="p-5 border-b md:border-b-0 border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Ký hiệu hóa đơn</div>
                                                    <div className="font-medium text-zinc-800 dark:text-zinc-200">{mockInvoiceResult.invoiceSymbol}</div>
                                                </div>
                                            </div>

                                            {/* Right Block */}
                                            <div>
                                                <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Số hóa đơn</div>
                                                    <div className="font-bold text-zinc-900 dark:text-zinc-100 text-lg">{mockInvoiceResult.invoiceNumber}</div>
                                                </div>
                                                <div className="p-5 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Ngày lập</div>
                                                    <div className="font-medium text-zinc-900 dark:text-zinc-100">{mockInvoiceResult.invoiceDate}</div>
                                                </div>
                                                <div className="p-5 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                    <div className="text-sm font-semibold text-zinc-500 dark:text-zinc-400 mb-1">Tổng cộng tiền thanh toán</div>
                                                    <div className="font-black text-blue-600 dark:text-blue-500 text-xl">{mockInvoiceResult.totalAmount}</div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Full Width Info */}
                                        <div className="border-t border-zinc-100 dark:border-zinc-800 bg-emerald-50/50 dark:bg-emerald-950/20 p-5 mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                            <div>
                                                <div className="text-sm font-semibold text-emerald-700 dark:text-emerald-500 mb-1">Mã của cơ quan thuế</div>
                                                <div className="font-mono font-bold text-emerald-900 dark:text-emerald-300 break-all">{mockInvoiceResult.authCode}</div>
                                            </div>
                                            <span className="inline-flex self-start sm:self-auto shrink-0 items-center justify-center px-4 py-2 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 rounded-lg text-sm font-bold border border-emerald-200 dark:border-emerald-800">
                                                ĐÃ CẤP MÃ CQT
                                            </span>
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
                                            Tra cứu hóa đơn khác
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
                    <div className="absolute left-1/2 -top-12 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50"></div>

                    <p className="font-bold text-zinc-900 dark:text-zinc-100 text-lg mb-6 tracking-wide">
                        Thuế Việt Nam - Hệ thống Hóa đơn điện tử Quốc gia
                    </p>
                    <p className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                        Cơ quan chủ quản: Tổng cục Thuế - Bộ Tài chính
                    </p>
                    <p className="hover:text-zinc-900 dark:hover:text-zinc-200 transition-colors">
                        Địa chỉ: Số 123 Lò Đúc, phường Đống Mác, quận Hai Bà Trưng, TP. Hà Nội | Hỗ trợ: 1900 1234
                    </p>
                </div>
            </footer>
        </div>
    );
}
