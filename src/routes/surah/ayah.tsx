import type { Ayah } from "@ntq/sdk";
import { Span } from "@yakad/ui";

type AyahBoxProps = {
    data: Ayah;
};

export default function AyahBox({ data }: AyahBoxProps) {
    return (
        <div dir="rtl" style={{ color: "#F4EFE4" }}>
            <bdi dir="rtl" style={{ fontSize: "35px", fontFamily: "Hafs, serif", lineHeight: 2.5, }} >
                {data.text}
            </bdi>

            <Span variant="body5" style={{ color: "#D6B875", fontFamily: "Amiri, serif" }}>
                ﴿{data.number.toLocaleString("fa")}﴾
            </Span>
        </div>
    );
}
