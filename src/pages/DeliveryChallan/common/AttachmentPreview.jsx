
import React from "react";

import {
    FiFileText,
    FiImage,
    FiDownload,
    FiPaperclip
} from "react-icons/fi";

import { getAttachmentUrl } from "../../services/deliveryChallanService";

const AttachmentPreview = ({ attachments = [] }) => {

    if (!attachments.length) {
        return (
            <div className="py-6 text-center text-sm text-[#968C7D]">
                No attachments available.
            </div>
        );
    }

    const isImage = (file) => {
        const type = file.filetype || "";

        return type.startsWith("image/");
    };

    const formatSize = (size) => {
        const bytes = Number(size || 0);

        if (bytes < 1024) return `${bytes} B`;

        if (bytes < 1024 * 1024) {
            return `${(bytes / 1024).toFixed(1)} KB`;
        }

        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    return (
        <div className="space-y-3">

            {attachments.map((file) => {

                const url = getAttachmentUrl(file.filepath);

                return (
                    <div
                        key={file.id}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border border-[#E7E0D5] bg-[#FCFAF6] hover:bg-[#F7F3EC] transition"
                    >

                        <div className="flex items-center gap-3 min-w-0">

                            <div className="w-10 h-10 shrink-0 rounded-lg bg-[#F2ECE1] flex items-center justify-center">

                                {isImage(file) ? (
                                    <FiImage
                                        size={19}
                                        className="text-[#A88D62]"
                                    />
                                ) : (
                                    <FiFileText
                                        size={19}
                                        className="text-[#A88D62]"
                                    />
                                )}

                            </div>

                            <div className="min-w-0">

                                <p className="text-sm font-semibold text-[#10253E] break-all">
                                    {file.filename}
                                </p>

                                <p className="text-xs text-[#968C7D] mt-1">
                                    {formatSize(file.filesize)}
                                </p>

                            </div>

                        </div>

                        <a
                            href={url}
                            target="_blank"
                            rel="noreferrer"
                            title="Open Attachment"
                            className="w-9 h-9 shrink-0 rounded-lg bg-[#10253E] text-white flex items-center justify-center hover:bg-[#1B3858] transition"
                        >
                            <FiDownload size={16} />
                        </a>

                    </div>
                );
            })}

        </div>
    );
};

export default AttachmentPreview;
