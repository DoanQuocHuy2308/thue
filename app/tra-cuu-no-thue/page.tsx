"use client";

import React, { useState, useEffect } from "react";
import { Search, RefreshCw, Home, AlertOctagon, FileText, Banknote, ShieldAlert, Receipt, ChevronRight, Star } from "lucide-react";
import Link from "next/link";

export default function TaxDebtSearch() {
    const [captchaText, setCaptchaText] = useState("a1b2c");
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

    // Mock Data for Tax Debt
    const mockDebtResult = {
        taxCode: "0100686174",
        name: "CÔNG TY CỔ PHẦN FPT",
        debtAmount: "1.500.000.000 VNĐ",
        debtType: "Thuế Thu nhập doanh nghiệp (TNDN)",
        managingTaxDept: "Cục Thuế TP Hà Nội",
        status: "Chưa nộp - Cảnh báo quá hạn",
        noticeDate: "05/03/2026",
        penaltyFee: "12.500.000 VNĐ",
    };

    return (
        <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 font-sans selection:bg-orange-500/30">
            {/* Premium Hero Header - Orange/Red gradient for warning context */}
            <header className="relative w-full h-[180px] sm:h-[200px] overflow-hidden bg-gradient-to-r from-orange-900 via-red-800 to-orange-900 shadow-xl">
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
                            <p className="text-orange-100/90 font-semibold text-sm sm:text-lg tracking-[0.2em] uppercase mt-1 sm:mt-2">
                                Cục Thuế - Bộ Tài Chính
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Navbar with Links */}
            <nav className="w-full bg-gradient-to-r from-red-700 to-red-600 shadow-md border-b border-red-800/80 backdrop-blur-sm sticky top-0 z-50 overflow-x-auto whitespace-nowrap scrollbar-hide">
                <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 sm:gap-2 w-max sm:w-auto">
                    <Link href="/">
                        <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white/90 font-medium hover:bg-black/10 transition-colors cursor-pointer text-sm sm:text-base hover:text-white">
                            <Home className="w-4 h-4 sm:w-5 sm:h-5" />
                            Trang chủ
                        </div>
                    </Link>
                    <Link href="/tra-cuu-no-thue">
                        <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-4 text-white font-bold bg-black/20 border-b-2 border-yellow-400 cursor-pointer text-sm sm:text-base">
                            <AlertOctagon className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400" />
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
                    <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 sm:p-8 flex items-center gap-4 relative overflow-hidden">
                        <div className="absolute right-0 top-0 bottom-0 w-64 bg-gradient-to-l from-black/10 to-transparent"></div>
                        <AlertOctagon className="text-yellow-300 w-8 h-8 sm:w-10 sm:h-10 drop-shadow-md relative z-10" />
                        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide relative z-10">
                            Tra cứu người nộp thuế nợ thuế
                        </h2>
                    </div>

                    <div className="p-6 sm:p-10 text-zinc-800 dark:text-zinc-200">
                        {/* Descriptive Alert */}
                        <div className="mb-10 mx-auto max-w-3xl bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/50 rounded-2xl p-5 flex items-start gap-4">
                            <ShieldAlert className="w-6 h-6 text-orange-600 dark:text-orange-500 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                                <h4 className="font-bold text-orange-800 dark:text-orange-400">Thông báo từ Tổng Cục Thuế</h4>
                                <p className="text-sm sm:text-base text-orange-900/80 dark:text-orange-300/80">
                                    Hệ thống tra cứu thông tin người nộp thuế có dấu hiệu chây ì, nợ đọng tiền thuế quá hạn 90 ngày. Các dữ liệu được cập nhật liên tục từ cơ sở dữ liệu ngành Thuế.
                                </p>
                            </div>
                        </div>

                        {/* Form Section */}
                        {!showResults && (
                            <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                                <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6">
                                    <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                                        <div className="bg-orange-50 dark:bg-orange-900/20 p-2 rounded-lg text-orange-600 dark:text-orange-400">
                                            <FileText className="w-5 h-5" />
                                        </div>
                                        Mã số thuế
                                        <span className="text-red-500 text-lg">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        className="w-full bg-zinc-50 dark:bg-zinc-950/50 border-2 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-4 focus:ring-orange-500/20 focus:border-orange-500 transition-all font-medium text-lg placeholder:text-zinc-400"
                                        placeholder="Nhập mã số thuế cần tra cứu nợ..."
                                    />
                                </div>

                                <div className="py-2">
                                    <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800"></div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] items-center gap-2 sm:gap-6 pb-2">
                                    <label className="text-zinc-700 dark:text-zinc-300 font-bold text-sm sm:text-base flex items-center gap-2 pt-2 md:pt-0">
                                        <div className="bg-amber-50 dark:bg-amber-900/20 p-2 rounded-lg text-amber-600 dark:text-amber-400">
                                            <ShieldAlert className="w-5 h-5" />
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
                                            className="relative overflow-hidden rounded-2xl border-2 border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800 h-[60px] w-40 sm:w-48 flex items-center justify-center select-none shadow-inner group cursor-pointer hover:border-orange-400 dark:hover:border-orange-600 transition-colors"
                                        >
                                            <div className="absolute inset-0 opacity-40 bg-[url('https://www.transparenttextures.com/patterns/noise-lines.png')] mix-blend-multiply dark:mix-blend-overlay"></div>
                                            <div className="absolute w-[150%] h-0.5 bg-orange-500/40 transform rotate-[15deg] mix-blend-multiply dark:mix-blend-screen"></div>
                                            <div className="absolute w-[150%] h-0.5 bg-red-500/40 transform -rotate-[10deg] translate-y-3 mix-blend-multiply dark:mix-blend-screen"></div>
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
                                        className="w-full sm:w-auto flex items-center justify-center gap-3 px-12 py-4 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-2xl font-bold text-lg shadow-[0_10px_30px_rgba(234,88,12,0.3)] hover:shadow-[0_15px_40px_rgba(234,88,12,0.4)] hover:-translate-y-1 transition-all duration-300 active:translate-y-0 active:scale-95 group"
                                    >
                                        <Search className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                                        Tra cứu nợ thuế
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
                                <div className="w-full rounded-2xl border-2 border-red-200 dark:border-red-900/50 overflow-hidden bg-white dark:bg-zinc-900 shadow-xl shadow-red-500/10">
                                    {/* Results Header */}
                                    <div className="bg-red-50 dark:bg-red-950/30 p-6 border-b border-red-100 dark:border-red-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-red-100 dark:bg-red-900/50 p-3 rounded-xl text-red-600 dark:text-red-400">
                                                <Banknote className="w-8 h-8" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-red-700 dark:text-red-400 uppercase">
                                                    Thông tin nợ thuế
                                                </h3>
                                                <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-2 mt-1">
                                                    Ngày thông báo: <span className="font-semibold text-zinc-900 dark:text-zinc-200">{mockDebtResult.noticeDate}</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="px-4 py-2 bg-red-100 dark:bg-red-900/40 border border-red-200 dark:border-red-800 rounded-lg">
                                            <span className="text-red-700 dark:text-red-400 font-bold text-sm tracking-wide">MỨC ĐỘ 2 - CẢNH BÁO</span>
                                        </div>
                                    </div>

                                    {/* Results Data Grid */}
                                    <div className="p-0">
                                        <div className="grid grid-cols-1">
                                            {/* Row 1 */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                                                    Mã số thuế
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2 font-black text-zinc-900 dark:text-zinc-100 text-xl">
                                                    {mockDebtResult.taxCode}
                                                </div>
                                            </div>

                                            {/* Row 2 */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                                                    Tên tổ chức/cá nhân
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2 font-bold text-zinc-900 dark:text-zinc-100 text-lg uppercase">
                                                    {mockDebtResult.name}
                                                </div>
                                            </div>

                                            {/* Row 3 - Highlighted Debt Amount */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b-2 border-red-100 dark:border-red-900/30 bg-red-50/50 dark:bg-red-950/10">
                                                <div className="p-4 md:p-6 text-sm font-bold text-red-700 dark:text-red-400 md:border-r border-red-100 dark:border-red-900/30 flex items-center">
                                                    Tổng số tiền nợ
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2">
                                                    <span className="text-3xl font-black text-red-600 dark:text-red-500 tracking-tight">
                                                        {mockDebtResult.debtAmount}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Row 3.5 - Penalty Fee */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 bg-orange-50/30 dark:bg-orange-950/10">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-orange-700 dark:text-orange-400 md:border-r border-zinc-100 dark:border-zinc-800 flex items-center">
                                                    Tiền phạt chậm nộp
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2 font-bold text-orange-600 dark:text-orange-500 text-lg">
                                                    + {mockDebtResult.penaltyFee}
                                                </div>
                                            </div>

                                            {/* Row 4 */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                                                    Loại thuế nợ
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2 text-zinc-800 dark:text-zinc-200 font-medium">
                                                    {mockDebtResult.debtType}
                                                </div>
                                            </div>

                                            {/* Row 5 */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-zinc-100 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                                                    Cơ quan ban hành
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2 text-zinc-800 dark:text-zinc-200">
                                                    {mockDebtResult.managingTaxDept}
                                                </div>
                                            </div>

                                            {/* Row 6 */}
                                            <div className="grid grid-cols-1 md:grid-cols-3 transition-colors bg-zinc-50/50 dark:bg-zinc-950/20">
                                                <div className="p-4 md:p-6 text-sm font-semibold text-zinc-500 dark:text-zinc-400 md:border-r border-zinc-100 dark:border-zinc-800">
                                                    Trạng thái
                                                </div>
                                                <div className="p-4 md:p-6 md:col-span-2">
                                                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 text-sm font-bold border border-red-200 dark:border-red-800">
                                                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse border border-red-300"></span>
                                                        {mockDebtResult.status}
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
                                            Tra cứu mã số khác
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
