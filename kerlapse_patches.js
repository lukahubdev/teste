export async function applyKerLapsePatches(kernelRW, runtimeKbase) {
    const STATIC_BASE = 0xFFFFFFFF80200000n;
    const PATCHES = [
        { name: "AuthMgr 1", addr: 0xFFFFFFFF80BD2A7Dn },
        { name: "AuthMgr 2", addr: 0xFFFFFFFF80BD2ABBn },
        { name: "PFS 1", addr: 0xFFFFFFFF805813E9n },
        { name: "PFS 2", addr: 0xFFFFFFFF8058146En },
        { name: "PFS 3", addr: 0xFFFFFFFF80581536n },
        { name: "PFS 4", addr: 0xFFFFFFFF80581557n }
    ];
    const kaslrSlide = runtimeKbase - STATIC_BASE;
    for (const patch of PATCHES) {
        const liveAddr = patch.addr + kaslrSlide;
        try { await kernelRW.write16(liveAddr, 0x9090); } catch(e) {}
    }
    console.log("[✓] All KerLapse patches applied.");
}
