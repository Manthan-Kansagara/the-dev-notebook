---
title: "OOP in Python and C++"
description: "self is Java's this, but you must write it yourself."
head: [{"tag":"title","content":"OOP in Python and C++ | Object-Oriented Programming notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"18. OOP in Python and C++","order":18}
---

<nav class="doc-tabs" aria-label="Object-Oriented Programming documents" data-pagefind-ignore><a href="/oop/handbook/" aria-current="true">Handbook</a><a href="/oop/interview/">Interview</a><a href="/oop/visual/">Visual guide</a><a href="/oop/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Java 25, with Python and C++</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Object_Oriented_Programming_Learning_Handbook.pdf">Handbook PDF</a></p>

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 18. OOP in Python and C++" style="--w:710px"><svg id="d2c38fd4f7eb3" width="100%" xmlns="http://www.w3.org/2000/svg" class="mindmapDiagram" style="max-width: 710.2100219726562px;" viewBox="5 5 710.2100219726562 477.7713317871094" role="graphics-document document" aria-roledescription="mindmap"><style>#d2c38fd4f7eb3{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d2c38fd4f7eb3 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d2c38fd4f7eb3 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d2c38fd4f7eb3 .error-icon{fill:var(--d-fill-3);}#d2c38fd4f7eb3 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d2c38fd4f7eb3 .edge-thickness-normal{stroke-width:1px;}#d2c38fd4f7eb3 .edge-thickness-thick{stroke-width:3.5px;}#d2c38fd4f7eb3 .edge-pattern-solid{stroke-dasharray:0;}#d2c38fd4f7eb3 .edge-thickness-invisible{stroke-width:0;fill:none;}#d2c38fd4f7eb3 .edge-pattern-dashed{stroke-dasharray:3;}#d2c38fd4f7eb3 .edge-pattern-dotted{stroke-dasharray:2;}#d2c38fd4f7eb3 .marker{fill:var(--d-line);stroke:var(--d-line);}#d2c38fd4f7eb3 .marker.cross{stroke:var(--d-line);}#d2c38fd4f7eb3 svg{font-family:Inter Variable;font-size:14px;}#d2c38fd4f7eb3 p{margin:0;}#d2c38fd4f7eb3 .edge{stroke-width:3;}#d2c38fd4f7eb3 .section--1 rect,#d2c38fd4f7eb3 .section--1 path,#d2c38fd4f7eb3 .section--1 circle,#d2c38fd4f7eb3 .section--1 polygon,#d2c38fd4f7eb3 .section--1 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section--1 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section--1 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon--1{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge--1{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth--1{stroke-width:17;}#d2c38fd4f7eb3 .section--1 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge--1{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-0 rect,#d2c38fd4f7eb3 .section-0 path,#d2c38fd4f7eb3 .section-0 circle,#d2c38fd4f7eb3 .section-0 polygon,#d2c38fd4f7eb3 .section-0 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-0 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-0 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-0{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-0{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-0{stroke-width:14;}#d2c38fd4f7eb3 .section-0 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-0{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-1 rect,#d2c38fd4f7eb3 .section-1 path,#d2c38fd4f7eb3 .section-1 circle,#d2c38fd4f7eb3 .section-1 polygon,#d2c38fd4f7eb3 .section-1 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section-1 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-1 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-1{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-1{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth-1{stroke-width:11;}#d2c38fd4f7eb3 .section-1 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-1{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-2 rect,#d2c38fd4f7eb3 .section-2 path,#d2c38fd4f7eb3 .section-2 circle,#d2c38fd4f7eb3 .section-2 polygon,#d2c38fd4f7eb3 .section-2 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-2 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-2 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-2{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-2{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-2{stroke-width:8;}#d2c38fd4f7eb3 .section-2 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-2{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-3 rect,#d2c38fd4f7eb3 .section-3 path,#d2c38fd4f7eb3 .section-3 circle,#d2c38fd4f7eb3 .section-3 polygon,#d2c38fd4f7eb3 .section-3 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section-3 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-3 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-3{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-3{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth-3{stroke-width:5;}#d2c38fd4f7eb3 .section-3 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-3{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-4 rect,#d2c38fd4f7eb3 .section-4 path,#d2c38fd4f7eb3 .section-4 circle,#d2c38fd4f7eb3 .section-4 polygon,#d2c38fd4f7eb3 .section-4 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-4 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-4 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-4{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-4{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-4{stroke-width:2;}#d2c38fd4f7eb3 .section-4 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-4{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-5 rect,#d2c38fd4f7eb3 .section-5 path,#d2c38fd4f7eb3 .section-5 circle,#d2c38fd4f7eb3 .section-5 polygon,#d2c38fd4f7eb3 .section-5 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section-5 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-5 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-5{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-5{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth-5{stroke-width:-1;}#d2c38fd4f7eb3 .section-5 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-5{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-6 rect,#d2c38fd4f7eb3 .section-6 path,#d2c38fd4f7eb3 .section-6 circle,#d2c38fd4f7eb3 .section-6 polygon,#d2c38fd4f7eb3 .section-6 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-6 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-6 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-6{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-6{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-6{stroke-width:-4;}#d2c38fd4f7eb3 .section-6 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-6{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-7 rect,#d2c38fd4f7eb3 .section-7 path,#d2c38fd4f7eb3 .section-7 circle,#d2c38fd4f7eb3 .section-7 polygon,#d2c38fd4f7eb3 .section-7 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section-7 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-7 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-7{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-7{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth-7{stroke-width:-7;}#d2c38fd4f7eb3 .section-7 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-7{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-8 rect,#d2c38fd4f7eb3 .section-8 path,#d2c38fd4f7eb3 .section-8 circle,#d2c38fd4f7eb3 .section-8 polygon,#d2c38fd4f7eb3 .section-8 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-8 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-8 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-8{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-8{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-8{stroke-width:-10;}#d2c38fd4f7eb3 .section-8 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-8{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-9 rect,#d2c38fd4f7eb3 .section-9 path,#d2c38fd4f7eb3 .section-9 circle,#d2c38fd4f7eb3 .section-9 polygon,#d2c38fd4f7eb3 .section-9 path{fill:var(--d-fill);}#d2c38fd4f7eb3 .section-9 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-9 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-9{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-9{stroke:var(--d-fill);}#d2c38fd4f7eb3 .edge-depth-9{stroke-width:-13;}#d2c38fd4f7eb3 .section-9 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-9{stroke:var(--d-fill);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-10 rect,#d2c38fd4f7eb3 .section-10 path,#d2c38fd4f7eb3 .section-10 circle,#d2c38fd4f7eb3 .section-10 polygon,#d2c38fd4f7eb3 .section-10 path{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-10 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-10 span{color:var(--d-text);}#d2c38fd4f7eb3 .node-icon-10{font-size:40px;color:var(--d-text);}#d2c38fd4f7eb3 .section-edge-10{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 .edge-depth-10{stroke-width:-16;}#d2c38fd4f7eb3 .section-10 line{stroke:var(--d-border);stroke-width:3;}#d2c38fd4f7eb3 .disabled,#d2c38fd4f7eb3 .disabled circle,#d2c38fd4f7eb3 .disabled text{fill:lightgray;}#d2c38fd4f7eb3 .disabled text{fill:#efefef;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].section-edge-10{stroke:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-root rect,#d2c38fd4f7eb3 .section-root path,#d2c38fd4f7eb3 .section-root circle,#d2c38fd4f7eb3 .section-root polygon{fill:var(--d-fill-2);}#d2c38fd4f7eb3 .section-root text{fill:var(--d-text);}#d2c38fd4f7eb3 .section-root span{color:var(--d-text);}#d2c38fd4f7eb3 .icon-container{height:100%;display:flex;justify-content:center;align-items:center;}#d2c38fd4f7eb3 .edge{fill:none;}#d2c38fd4f7eb3 .mindmap-node-label{dy:1em;alignment-baseline:middle;text-anchor:middle;dominant-baseline:middle;text-align:center;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-root rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-root path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-root circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-root polygon{fill:var(--d-fill-2);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-root .text-inner-tspan{fill:var(--d-text);}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section--1 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section--1 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-0 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-0 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-1 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-1 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-2 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-2 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-3 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-3 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-4 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-4 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-5 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-5 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-6 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-6 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-7 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-7 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-8 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-8 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-9 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-9 line{stroke-width:0;}#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 rect,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 path,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 circle,#d2c38fd4f7eb3 [data-look="neo"].mindmap-node.section-10 polygon{stroke:url(#d2c38fd4f7eb3-gradient);fill:var(--d-fill);}#d2c38fd4f7eb3 .section-10 line{stroke-width:0;}#d2c38fd4f7eb3 .node .neo-node{stroke:var(--d-border);}#d2c38fd4f7eb3 [data-look="neo"].node rect,#d2c38fd4f7eb3 [data-look="neo"].cluster rect,#d2c38fd4f7eb3 [data-look="neo"].node polygon{stroke:url(#d2c38fd4f7eb3-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 [data-look="neo"].swimlane.cluster rect{filter:none;}#d2c38fd4f7eb3 [data-look="neo"].node path{stroke:url(#d2c38fd4f7eb3-gradient);stroke-width:1px;}#d2c38fd4f7eb3 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d2c38fd4f7eb3 [data-look="neo"].node circle{stroke:url(#d2c38fd4f7eb3-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 [data-look="neo"].node circle .state-start{fill:#000000;}#d2c38fd4f7eb3 [data-look="neo"].icon-shape .icon{fill:url(#d2c38fd4f7eb3-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d2c38fd4f7eb3-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d2c38fd4f7eb3 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d2c38fd4f7eb3_mindmap-pointEnd" class="marker mindmap" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d2c38fd4f7eb3_mindmap-pointStart" class="marker mindmap" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d2c38fd4f7eb3_mindmap-pointEnd-margin" class="marker mindmap" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d2c38fd4f7eb3_mindmap-pointStart-margin" class="marker mindmap" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><g class="subgraphs"></g><g class="edgePaths"><path d="M391.25,235.242L390.544,226.151C389.837,217.059,388.425,198.876,387.012,180.693C385.599,162.51,384.187,144.326,383.48,135.235L382.774,126.143" id="d2c38fd4f7eb3-edge_0_1" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_1" data-points="W3sieCI6MzkxLjI0OTkyMDU4MTQ4MjYsInkiOjIzNS4yNDIzNzQxMzc1MDA4fSx7IngiOjM4Ny4wMTE5NzQ4OTQ2MjM0NSwieSI6MTgwLjY5MjgwNDQ0NTE2Njg0fSx7IngiOjM4Mi43NzQwMjkyMDc3NjQzLCJ5IjoxMjYuMTQzMjM0NzUyODMyODR9XQ==" data-look="classic"></path><path d="M395.697,106.029L404.748,102.714C413.798,99.398,431.899,92.767,450.001,86.137C468.102,79.506,486.203,72.875,495.254,69.56L504.304,66.245" id="d2c38fd4f7eb3-edge_1_2" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_2" data-points="W3sieCI6Mzk1LjY5NjkzODcwMjU4OTE0LCJ5IjoxMDYuMDI4ODc0Mzk0ODM5MX0seyJ4Ijo0NTAuMDAwNjUxNzgzNzIyNDUsInkiOjg2LjEzNjczNjk0OTczNjkzfSx7IngiOjUwNC4zMDQzNjQ4NjQ4NTU3NiwieSI6NjYuMjQ0NTk5NTA0NjM0NzZ9XQ==" data-look="classic"></path><path d="M396.153,114.873L407.285,117.694C418.418,120.514,440.683,126.156,462.949,131.798C485.214,137.44,507.48,143.082,518.612,145.903L529.745,148.723" id="d2c38fd4f7eb3-edge_1_3" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_3" data-points="W3sieCI6Mzk2LjE1MjY1MzgzNTc3Mjc1LCJ5IjoxMTQuODcyNjg1OTc0MjAwMjd9LHsieCI6NDYyLjk0ODkwNDkxMTY5NiwieSI6MTMxLjc5ODA4NDMzNzg1NTJ9LHsieCI6NTI5Ljc0NTE1NTk4NzYxOTIsInkiOjE0OC43MjM0ODI3MDE1MTAxfV0=" data-look="classic"></path><path d="M366.911,108.208L354.757,105.743C342.602,103.278,318.292,98.349,293.982,93.42C269.673,88.491,245.363,83.562,233.208,81.098L221.054,78.633" id="d2c38fd4f7eb3-edge_1_4" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_4" data-points="W3sieCI6MzY2LjkxMTMzMTA0ODczNzEsInkiOjEwOC4yMDc1MzUzNTU1MDA1M30seyJ4IjoyOTMuOTgyNDYyMTE4ODIwMywieSI6OTMuNDIwMzg1ODc0NTYxNTN9LHsieCI6MjIxLjA1MzU5MzE4ODkwMzQ4LCJ5Ijo3OC42MzMyMzYzOTM2MjI1NH1d" data-look="classic"></path><path d="M367.42,116.044L358.105,119.232C348.789,122.419,330.159,128.794,311.528,135.168C292.897,141.543,274.267,147.918,264.951,151.105L255.636,154.293" id="d2c38fd4f7eb3-edge_1_5" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_5" data-points="W3sieCI6MzY3LjQxOTk2ODE5MzExNDIsInkiOjExNi4wNDQzMjk2NDMzMjM4Nn0seyJ4IjozMTEuNTI3OTI1ODkzMzY0NDUsInkiOjEzNS4xNjg0NDAzOTgyNzQ3NX0seyJ4IjoyNTUuNjM1ODgzNTkzNjE0NzUsInkiOjE1NC4yOTI1NTExNTMyMjU2NX1d" data-look="classic"></path><path d="M375.209,97.624L373.102,93.16C370.996,88.697,366.782,79.771,362.569,70.844C358.355,61.918,354.141,52.991,352.035,48.528L349.928,44.065" id="d2c38fd4f7eb3-edge_1_6" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_6" data-points="W3sieCI6Mzc1LjIwOTIxOTg5Nzk1OTI2LCJ5Ijo5Ny42MjM1NjI2NjQxMzI4OX0seyJ4IjozNjIuNTY4NTMxNzY1MTI1NiwieSI6NzAuODQ0MTQ5MzI5ODQzODR9LHsieCI6MzQ5LjkyNzg0MzYzMjI5MTk3LCJ5Ijo0NC4wNjQ3MzU5OTU1NTQ4fV0=" data-look="classic"></path><path d="M396.626,264.593L399.248,273.548C401.869,282.502,407.112,300.412,412.355,318.321C417.598,336.23,422.841,354.139,425.462,363.094L428.084,372.049" id="d2c38fd4f7eb3-edge_0_7" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_7" data-points="W3sieCI6Mzk2LjYyNjE0MjAyNjA3MTgsInkiOjI2NC41OTMxMDk2NDUwODg1M30seyJ4Ijo0MTIuMzU0OTgwNjY1NzU0NCwieSI6MzE4LjMyMDkzMTU5Nzk3MTM3fSx7IngiOjQyOC4wODM4MTkzMDU0MzcsInkiOjM3Mi4wNDg3NTM1NTA4NTQyfV0=" data-look="classic"></path><path d="M443.415,396.515L448.078,400.739C452.741,404.963,462.067,413.41,471.393,421.858C480.719,430.306,490.044,438.753,494.707,442.977L499.37,447.201" id="d2c38fd4f7eb3-edge_7_8" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_7_8" data-points="W3sieCI6NDQzLjQxNTI2ODY3Nzg2MzQsInkiOjM5Ni41MTQ4MzkxNjc3NzI1fSx7IngiOjQ3MS4zOTI3MzU4MzY3OTIsInkiOjQyMS44NTc5Mzc1MjQ4ODA4N30seyJ4Ijo0OTkuMzcwMjAyOTk1NzIwNTUsInkiOjQ0Ny4yMDEwMzU4ODE5ODkyNH1d" data-look="classic"></path><path d="M418.24,391.676L409.535,394.915C400.831,398.155,383.421,404.634,366.012,411.112C348.602,417.591,331.193,424.07,322.488,427.309L313.783,430.548" id="d2c38fd4f7eb3-edge_7_9" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_7_9" data-points="W3sieCI6NDE4LjI0MDA2NzgxOTU4MTUsInkiOjM5MS42NzYwOTg3MzE3NDIyfSx7IngiOjM2Ni4wMTE2MTU3MzgxNjE0LCJ5Ijo0MTEuMTEyMjI1NzA4MDkyNjR9LHsieCI6MzEzLjc4MzE2MzY1Njc0MTM1LCJ5Ijo0MzAuNTQ4MzUyNjg0NDQzMX1d" data-look="classic"></path><path d="M445.287,378.942L451.54,375.33C457.794,371.717,470.3,364.493,482.807,357.269C495.314,350.045,507.821,342.82,514.074,339.208L520.327,335.596" id="d2c38fd4f7eb3-edge_7_10" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_7_10" data-points="W3sieCI6NDQ1LjI4Njk3NzI5OTkyNTI0LCJ5IjozNzguOTQxNzg1MTkxMzk0Nn0seyJ4Ijo0ODIuODA3MTAxNTI4NTUxNywieSI6MzU3LjI2ODg3MDUxNjg2ODF9LHsieCI6NTIwLjMyNzIyNTc1NzE3ODIsInkiOjMzNS41OTU5NTU4NDIzNDE2fV0=" data-look="classic"></path><path d="M417.468,384.192L405.873,382.431C394.278,380.669,371.088,377.147,347.898,373.624C324.708,370.101,301.518,366.579,289.923,364.818L278.328,363.056" id="d2c38fd4f7eb3-edge_7_11" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_7_11" data-points="W3sieCI6NDE3LjQ2ODMxMTUxMTI0NjI3LCJ5IjozODQuMTkxODcyOTUzMTU1Mjd9LHsieCI6MzQ3Ljg5ODE1Mzg2ODkyOTYsInkiOjM3My42MjQwNjg1NzQzNTgyNn0seyJ4IjoyNzguMzI3OTk2MjI2NjEzLCJ5IjozNjMuMDU2MjY0MTk1NTYxMjV9XQ==" data-look="classic"></path><path d="M447.243,387.73L459.97,388.825C472.697,389.919,498.151,392.108,523.606,394.298C549.06,396.487,574.514,398.676,587.241,399.771L599.968,400.865" id="d2c38fd4f7eb3-edge_7_12" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_7_12" data-points="W3sieCI6NDQ3LjI0MzAyMjA3OTgxNTIsInkiOjM4Ny43Mjk5MDU4MTEwMDI4fSx7IngiOjUyMy42MDU2NTgwMjI1NjEyLCJ5IjozOTQuMjk3NTkxNjI4ODM5NTR9LHsieCI6NTk5Ljk2ODI5Mzk2NTMwNzIsInkiOjQwMC44NjUyNzc0NDY2NzYyNn1d" data-look="classic"></path><path d="M377.439,251.106L365.807,251.811C354.175,252.517,330.91,253.928,307.645,255.34C284.381,256.751,261.116,258.162,249.484,258.868L237.851,259.574" id="d2c38fd4f7eb3-edge_0_13" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_13" data-points="W3sieCI6Mzc3LjQzOTI5MTQwMjk1Njc3LCJ5IjoyNTEuMTA1NTk1OTEwMzM3NH0seyJ4IjozMDcuNjQ1MjI4MzUwMjQwMiwieSI6MjU1LjMzOTU2MTY4MTIxMTN9LHsieCI6MjM3Ljg1MTE2NTI5NzUyMzY0LCJ5IjoyNTkuNTczNTI3NDUyMDg1Mn1d" data-look="classic"></path><path d="M207.889,261.043L197.386,261.436C186.882,261.829,165.876,262.616,144.869,263.402C123.862,264.188,102.856,264.975,92.352,265.368L81.849,265.761" id="d2c38fd4f7eb3-edge_13_14" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_13_14" data-points="W3sieCI6MjA3Ljg4OTE4ODIxNzY2NzgsInkiOjI2MS4wNDI5MTY0MjY0MDM1Nn0seyJ4IjoxNDQuODY5MDMyNDkwMTYzNDIsInkiOjI2My40MDE5NTUyNzY4MjcwNH0seyJ4Ijo4MS44NDg4NzY3NjI2NTkwNSwieSI6MjY1Ljc2MDk5NDEyNzI1MDV9XQ==" data-look="classic"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="edge_0_1" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_2" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_3" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_4" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_5" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_6" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_0_7" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_7_8" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_7_9" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_7_10" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_7_11" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_7_12" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_0_13" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_13_14" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node mindmap-node section-root section--1" id="d2c38fd4f7eb3-node_0" data-look="classic" transform="translate(392.41176672015354, 250.19731023064594)"><circle class="basic label-container" style="" r="64.6640625" cx="0" cy="0"></circle><g class="label" style="" transform="translate(-54.6640625, -10.5)"><rect></rect><foreignObject width="109.328125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Other languages</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_1" data-look="classic" transform="translate(381.61218306909336, 111.18829865968769)"><path id="d2c38fd4f7eb3-node_1" class="node-bkg node-0" style="" d="M-43.2734375 10.5 v-21 q0,-5 5,-5 h76.546875 q5,0 5,5 v21 q0,5 -5,5 h-76.546875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-43.2734375" y1="15.5" x2="43.2734375" y2="15.5"></line><g class="label" style="" transform="translate(-23.2734375, -10.5)"><rect></rect><foreignObject width="46.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Python</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_2" data-look="classic" transform="translate(518.3891204983515, 61.08517523978617)"><path id="d2c38fd4f7eb3-node_2" class="node-bkg node-0" style="" d="M-58.171875 10.5 v-21 q0,-5 5,-5 h106.34375 q5,0 5,5 v21 q0,5 -5,5 h-106.34375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-58.171875" y1="15.5" x2="58.171875" y2="15.5"></line><g class="label" style="" transform="translate(-38.171875, -10.5)"><rect></rect><foreignObject width="76.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>self and init</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_3" data-look="classic" transform="translate(544.2856267542986, 152.40787001602268)"><path id="d2c38fd4f7eb3-node_3" class="node-bkg node-0" style="" d="M-93.0859375 10.5 v-21 q0,-5 5,-5 h176.171875 q5,0 5,5 v21 q0,5 -5,5 h-176.171875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-93.0859375" y1="15.5" x2="93.0859375" y2="15.5"></line><g class="label" style="" transform="translate(-73.0859375, -10.5)"><rect></rect><foreignObject width="146.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Privacy by convention</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_4" data-look="classic" transform="translate(206.35274116854725, 75.65247308943538)"><path id="d2c38fd4f7eb3-node_4" class="node-bkg node-0" style="" d="M-117.671875 10.5 v-21 q0,-5 5,-5 h225.34375 q5,0 5,5 v21 q0,5 -5,5 h-225.34375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-117.671875" y1="15.5" x2="117.671875" y2="15.5"></line><g class="label" style="" transform="translate(-97.671875, -10.5)"><rect></rect><foreignObject width="195.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Multiple inheritance and MRO</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_5" data-look="classic" transform="translate(241.44366871763555, 159.14858213686182)"><path id="d2c38fd4f7eb3-node_5" class="node-bkg node-0" style="" d="M-59.7734375 10.5 v-21 q0,-5 5,-5 h109.546875 q5,0 5,5 v21 q0,5 -5,5 h-109.546875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-59.7734375" y1="15.5" x2="59.7734375" y2="15.5"></line><g class="label" style="" transform="translate(-39.7734375, -10.5)"><rect></rect><foreignObject width="79.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Duck typing</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d2c38fd4f7eb3-node_6" data-look="classic" transform="translate(343.52488046115786, 30.5)"><path id="d2c38fd4f7eb3-node_6" class="node-bkg node-0" style="" d="M-75.125 10.5 v-21 q0,-5 5,-5 h140.25 q5,0 5,5 v21 q0,5 -5,5 h-140.25 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-75.125" y1="15.5" x2="75.125" y2="15.5"></line><g class="label" style="" transform="translate(-55.125, -10.5)"><rect></rect><foreignObject width="110.25" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Dunder methods</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_7" data-look="classic" transform="translate(432.29819461135526, 386.4445529652968)"><path id="d2c38fd4f7eb3-node_7" class="node-bkg node-0" style="" d="M-34.3828125 10.5 v-21 q0,-5 5,-5 h58.765625 q5,0 5,5 v21 q0,5 -5,5 h-58.765625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-34.3828125" y1="15.5" x2="34.3828125" y2="15.5"></line><g class="label" style="" transform="translate(-14.3828125, -10.5)"><rect></rect><foreignObject width="28.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>C++</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_8" data-look="classic" transform="translate(510.4872770622287, 457.27132208446494)"><path id="d2c38fd4f7eb3-node_8" class="node-bkg node-0" style="" d="M-92.0078125 10.5 v-21 q0,-5 5,-5 h174.015625 q5,0 5,5 v21 q0,5 -5,5 h-174.015625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-92.0078125" y1="15.5" x2="92.0078125" y2="15.5"></line><g class="label" style="" transform="translate(-72.0078125, -10.5)"><rect></rect><foreignObject width="144.015625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Stack or heap objects</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_9" data-look="classic" transform="translate(299.7250368649676, 435.7798984508885)"><path id="d2c38fd4f7eb3-node_9" class="node-bkg node-0" style="" d="M-84.3359375 10.5 v-21 q0,-5 5,-5 h158.671875 q5,0 5,5 v21 q0,5 -5,5 h-158.671875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-84.3359375" y1="15.5" x2="84.3359375" y2="15.5"></line><g class="label" style="" transform="translate(-64.3359375, -10.5)"><rect></rect><foreignObject width="128.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Destructor and RAII</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_10" data-look="classic" transform="translate(533.3160084457481, 328.0931880684394)"><path id="d2c38fd4f7eb3-node_10" class="node-bkg node-0" style="" d="M-40.4296875 10.5 v-21 q0,-5 5,-5 h70.859375 q5,0 5,5 v21 q0,5 -5,5 h-70.859375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-40.4296875" y1="15.5" x2="40.4296875" y2="15.5"></line><g class="label" style="" transform="translate(-20.4296875, -10.5)"><rect></rect><foreignObject width="40.859375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>virtual</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_11" data-look="classic" transform="translate(263.498113126504, 360.80358418341973)"><path id="d2c38fd4f7eb3-node_11" class="node-bkg node-0" style="" d="M-78.6015625 10.5 v-21 q0,-5 5,-5 h147.203125 q5,0 5,5 v21 q0,5 -5,5 h-147.203125 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-78.6015625" y1="15.5" x2="78.6015625" y2="15.5"></line><g class="label" style="" transform="translate(-58.6015625, -10.5)"><rect></rect><foreignObject width="117.203125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Diamond problem</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d2c38fd4f7eb3-node_12" data-look="classic" transform="translate(614.9131214337672, 402.1506302923823)"><path id="d2c38fd4f7eb3-node_12" class="node-bkg node-0" style="" d="M-90.296875 10.5 v-21 q0,-5 5,-5 h170.59375 q5,0 5,5 v21 q0,5 -5,5 h-170.59375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-90.296875" y1="15.5" x2="90.296875" y2="15.5"></line><g class="label" style="" transform="translate(-70.296875, -10.5)"><rect></rect><foreignObject width="140.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Operator overloading</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d2c38fd4f7eb3-node_13" data-look="classic" transform="translate(222.87868998032684, 260.4818131317767)"><path id="d2c38fd4f7eb3-node_13" class="node-bkg node-0" style="" d="M-50.328125 10.5 v-21 q0,-5 5,-5 h90.65625 q5,0 5,5 v21 q0,5 -5,5 h-90.65625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-50.328125" y1="15.5" x2="50.328125" y2="15.5"></line><g class="label" style="" transform="translate(-30.328125, -10.5)"><rect></rect><foreignObject width="60.65625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Compare</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d2c38fd4f7eb3-node_14" data-look="classic" transform="translate(66.859375, 266.3220974218774)"><path id="d2c38fd4f7eb3-node_14" class="node-bkg node-0" style="" d="M-51.859375 10.5 v-21 q0,-5 5,-5 h93.71875 q5,0 5,5 v21 q0,5 -5,5 h-93.71875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-51.859375" y1="15.5" x2="51.859375" y2="15.5"></line><g class="label" style="" transform="translate(-31.859375, -10.5)"><rect></rect><foreignObject width="63.71875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>One table</p></span></div></foreignObject></g></g></g></g><defs><filter id="d2c38fd4f7eb3-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d2c38fd4f7eb3-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d2c38fd4f7eb3-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient><defs><linearGradient id="d2c38fd4f7eb3-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></defs></svg></div>

## 18.1 Classes, self and constructors

:::tip[In simple words]
`self` is Java's `this`, but you must write it yourself.
:::

:::note[Technical definition]
`__init__` initialises a new object. Every instance method receives the object as its first parameter, by convention `self`. **Class attributes** are shared; **instance attributes** are created with `self.x = ...`.
:::

```python
class Student:
    school = "Python High"                 # class attribute, like static

    def __init__(self, name, marks=0):     # default value instead of overloading
        self.name = name
        self.marks = marks

    @classmethod
    def from_text(cls, text):              # a second way to construct
        name, marks = text.split(",")
        return cls(name, int(marks))

    @staticmethod
    def passed(marks):
        return marks >= 40

    def __str__(self):                     # like toString
        return f"{self.name}: {self.marks}"

s = Student.from_text("Asha,91")
print(s, Student.passed(s.marks), s.school)
```

```text
Asha: 91 True Python High
```

> **Trap: a mutable class attribute:** `items = []` directly in the class body is **one list for all objects**. Create it in `__init__` with `self.items = []`. A default argument `def f(x=[])` has the same problem.

**Say:** "`__init__` initialises the object, and `self` is the instance. Python has no constructor overloading; I use default arguments or a classmethod as an alternative constructor."

**Real-life example:** a form where you must write your own name on each page (`self`), while Java prints it for you.

## 18.2 Encapsulation by convention

:::tip[In simple words]
Python puts up a sign "staff only", not a locked door.
:::

:::note[Technical definition]
`_x` means internal by convention. `__x` triggers **name mangling** to `_Class__x`, which avoids clashes in subclasses but is not real privacy. **`@property`** gives controlled access with attribute syntax.
:::

```python
class Account:
    def __init__(self, balance):
        self.balance = balance             # already goes through the setter
        self.__pin = 1234

    @property
    def balance(self):
        return self._balance

    @balance.setter
    def balance(self, value):
        if value < 0:
            raise ValueError("no negative balance")
        self._balance = value

a = Account(500)
try:
    a.balance = -1
except ValueError as e:
    print(e)
print(a.balance, hasattr(a, "__pin"), a._Account__pin)
```

```text
no negative balance
500 False 1234
```

**Say:** "Python has no private keyword. One underscore is a convention, two cause name mangling, and property lets me add validation later without changing the callers."

**Real-life example:** a curtain instead of a wall: people respect it, but it does not stop them.

## 18.3 Multiple inheritance and the MRO

:::tip[In simple words]
A child can have several parents. If two of them have the same method, Python follows a fixed list to decide.
:::

:::note[Technical definition]
Python supports **multiple inheritance**. The **method resolution order** (MRO), computed by **C3 linearization**, gives one consistent search order. `super()` calls the **next class in the MRO**, not necessarily the parent.
:::

```python
class A:
    def hi(self): print("A")

class B(A):
    def hi(self): print("B"); super().hi()

class C(A):
    def hi(self): print("C"); super().hi()

class D(B, C):
    def hi(self): print("D"); super().hi()

D().hi()
print([c.__name__ for c in D.__mro__])
```

```text
D
B
C
A
['D', 'B', 'C', 'A', 'object']
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 18.3 Multiple inheritance and the MRO" style="--w:272px"><svg id="d62f04d2069ca" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 272.046875px;" viewBox="0 0 272.046875 269" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#d62f04d2069ca{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d62f04d2069ca .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d62f04d2069ca .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d62f04d2069ca .error-icon{fill:var(--d-fill-3);}#d62f04d2069ca .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d62f04d2069ca .edge-thickness-normal{stroke-width:1px;}#d62f04d2069ca .edge-thickness-thick{stroke-width:3.5px;}#d62f04d2069ca .edge-pattern-solid{stroke-dasharray:0;}#d62f04d2069ca .edge-thickness-invisible{stroke-width:0;fill:none;}#d62f04d2069ca .edge-pattern-dashed{stroke-dasharray:3;}#d62f04d2069ca .edge-pattern-dotted{stroke-dasharray:2;}#d62f04d2069ca .marker{fill:var(--d-line);stroke:var(--d-line);}#d62f04d2069ca .marker.cross{stroke:var(--d-line);}#d62f04d2069ca svg{font-family:Inter Variable;font-size:14px;}#d62f04d2069ca p{margin:0;}#d62f04d2069ca .label{font-family:Inter Variable;color:var(--d-text);}#d62f04d2069ca .cluster-label text{fill:var(--d-text);}#d62f04d2069ca .cluster-label span{color:var(--d-text);}#d62f04d2069ca .cluster-label span p{background-color:transparent;}#d62f04d2069ca .label text,#d62f04d2069ca span{fill:var(--d-text);color:var(--d-text);}#d62f04d2069ca .node rect,#d62f04d2069ca .node circle,#d62f04d2069ca .node ellipse,#d62f04d2069ca .node polygon,#d62f04d2069ca .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#d62f04d2069ca .rough-node .label text,#d62f04d2069ca .node .label text,#d62f04d2069ca .image-shape .label,#d62f04d2069ca .icon-shape .label{text-anchor:middle;}#d62f04d2069ca .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#d62f04d2069ca .rough-node .label,#d62f04d2069ca .node .label,#d62f04d2069ca .image-shape .label,#d62f04d2069ca .icon-shape .label{text-align:center;}#d62f04d2069ca .node.clickable{cursor:pointer;}#d62f04d2069ca .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#d62f04d2069ca .arrowheadPath{fill:#0b0b0b;}#d62f04d2069ca .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#d62f04d2069ca .flowchart-link{stroke:var(--d-line);fill:none;}#d62f04d2069ca .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#d62f04d2069ca .edgeLabel p{background-color:var(--d-fill-3);}#d62f04d2069ca .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d62f04d2069ca .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#d62f04d2069ca .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#d62f04d2069ca .cluster text{fill:var(--d-text);}#d62f04d2069ca .cluster span{color:var(--d-text);}#d62f04d2069ca .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#d62f04d2069ca .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#d62f04d2069ca div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#d62f04d2069ca .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#d62f04d2069ca rect.text{fill:none;stroke-width:0;}#d62f04d2069ca .icon-shape,#d62f04d2069ca .image-shape{background-color:var(--d-fill-3);text-align:center;}#d62f04d2069ca .icon-shape p,#d62f04d2069ca .image-shape p{background-color:var(--d-fill-3);padding:2px;}#d62f04d2069ca .icon-shape .label rect,#d62f04d2069ca .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#d62f04d2069ca .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#d62f04d2069ca .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#d62f04d2069ca .node .neo-node{stroke:var(--d-border);}#d62f04d2069ca [data-look="neo"].node rect,#d62f04d2069ca [data-look="neo"].cluster rect,#d62f04d2069ca [data-look="neo"].node polygon{stroke:url(#d62f04d2069ca-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d62f04d2069ca [data-look="neo"].swimlane.cluster rect{filter:none;}#d62f04d2069ca [data-look="neo"].node path{stroke:url(#d62f04d2069ca-gradient);stroke-width:1px;}#d62f04d2069ca [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d62f04d2069ca [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d62f04d2069ca [data-look="neo"].node circle{stroke:url(#d62f04d2069ca-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d62f04d2069ca [data-look="neo"].node circle .state-start{fill:#000000;}#d62f04d2069ca [data-look="neo"].icon-shape .icon{fill:url(#d62f04d2069ca-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d62f04d2069ca [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d62f04d2069ca-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d62f04d2069ca :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d62f04d2069ca_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="d62f04d2069ca_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d62f04d2069ca_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="d62f04d2069ca_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d62f04d2069ca_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="d62f04d2069ca_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="d62f04d2069ca_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M105.801,59L100.863,63.167C95.925,67.333,86.048,75.667,81.11,83.333C76.172,91,76.172,98,76.172,101.5L76.172,105" id="d62f04d2069ca-L_A_B_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_B_0" data-points="W3sieCI6MTA1LjgwMTM2MTM4NjEzODYxLCJ5Ijo1OX0seyJ4Ijo3Ni4xNzE4NzUsInkiOjg0fSx7IngiOjc2LjE3MTg3NSwieSI6MTA5fV0=" data-look="classic" marker-end="url(#d62f04d2069ca_flowchart-v2-pointEnd)"></path><path d="M166.246,59L171.184,63.167C176.122,67.333,185.999,75.667,190.937,83.333C195.875,91,195.875,98,195.875,101.5L195.875,105" id="d62f04d2069ca-L_A_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_A_C_0" data-points="W3sieCI6MTY2LjI0NTUxMzYxMzg2MTQsInkiOjU5fSx7IngiOjE5NS44NzUsInkiOjg0fSx7IngiOjE5NS44NzUsInkiOjEwOX1d" data-look="classic" marker-end="url(#d62f04d2069ca_flowchart-v2-pointEnd)"></path><path d="M76.172,160L76.172,164.167C76.172,168.333,76.172,176.667,80.601,184.57C85.029,192.474,93.887,199.947,98.315,203.684L102.744,207.421" id="d62f04d2069ca-L_B_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_B_D_0" data-points="W3sieCI6NzYuMTcxODc1LCJ5IjoxNjB9LHsieCI6NzYuMTcxODc1LCJ5IjoxODV9LHsieCI6MTA1LjgwMTM2MTM4NjEzODYxLCJ5IjoyMTB9XQ==" data-look="classic" marker-end="url(#d62f04d2069ca_flowchart-v2-pointEnd)"></path><path d="M195.875,160L195.875,164.167C195.875,168.333,195.875,176.667,191.446,184.57C187.018,192.474,178.16,199.947,173.731,203.684L169.303,207.421" id="d62f04d2069ca-L_C_D_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_C_D_0" data-points="W3sieCI6MTk1Ljg3NSwieSI6MTYwfSx7IngiOjE5NS44NzUsInkiOjE4NX0seyJ4IjoxNjYuMjQ1NTEzNjEzODYxNCwieSI6MjEwfV0=" data-look="classic" marker-end="url(#d62f04d2069ca_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="L_A_B_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_A_C_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_B_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="L_C_D_0" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="d62f04d2069ca-flowchart-A-0" data-look="classic" transform="translate(136.0234375, 33.5)"><rect class="basic label-container" style="" x="-34.8359375" y="-25.5" width="69.671875" height="51"></rect><g class="label" style="" transform="translate(-4.8359375, -10.5)"><rect></rect><foreignObject width="9.671875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>A</p></span></div></foreignObject></g></g><g class="node default" id="d62f04d2069ca-flowchart-B-1" data-look="classic" transform="translate(76.171875, 134.5)"><rect class="basic label-container" style="" x="-34.5859375" y="-25.5" width="69.171875" height="51"></rect><g class="label" style="" transform="translate(-4.5859375, -10.5)"><rect></rect><foreignObject width="9.171875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>B</p></span></div></foreignObject></g></g><g class="node default" id="d62f04d2069ca-flowchart-C-3" data-look="classic" transform="translate(195.875, 134.5)"><rect class="basic label-container" style="" x="-35.1171875" y="-25.5" width="70.234375" height="51"></rect><g class="label" style="" transform="translate(-5.1171875, -10.5)"><rect></rect><foreignObject width="10.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>C</p></span></div></foreignObject></g></g><g class="node default" id="d62f04d2069ca-flowchart-D-5" data-look="classic" transform="translate(136.0234375, 235.5)"><rect class="basic label-container" style="" x="-128.0234375" y="-25.5" width="256.046875" height="51"></rect><g class="label" style="" transform="translate(-98.0234375, -10.5)"><rect></rect><foreignObject width="196.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>D: B first, then C, then A once</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="d62f04d2069ca-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d62f04d2069ca-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d62f04d2069ca-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "Python solves the diamond problem with the MRO. In D(B, C) it searches D, B, C, A, and each class only once. super() follows that order, so all cooperating classes are called."

**Real-life example:** two uncles give different advice. The family has agreed in advance whose word comes first.

## 18.4 Duck typing and abstract base classes

:::tip[In simple words]
If it walks like a duck and quacks like a duck, treat it as a duck. Nobody asks for its papers.
:::

:::note[Technical definition]
**Duck typing:** an object's suitability depends on the methods it has, not on its class. **`abc.ABC`** with `@abstractmethod` enforces that subclasses implement a method, at the moment of instantiation. Python has no method overloading: a later `def` replaces the earlier one.
:::

```python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): ...

class Square(Shape):
    def __init__(self, s): self.s = s
    def area(self): return self.s ** 2

class Plot:                                # no relation to Shape
    def area(self): return 1200

for x in (Square(4), Plot()):
    print(x.area())
try:
    Shape()
except TypeError:
    print("Shape is abstract")
```

```text
16
1200
Shape is abstract
```

**Say:** "Python polymorphism does not need a common parent, only the right method. When I want a guaranteed contract, I use an abstract base class or a Protocol."

**Real-life example:** a taxi app cares that you can drive, not which school taught you.

## 18.5 Dunder methods

:::tip[In simple words]
Special names that let your object work with `+`, `==`, `len()` and `print()`.
:::

:::note[Technical definition]
**Special ("dunder") methods** such as `__add__`, `__eq__`, `__len__` and `__repr__` are called by operators and built-in functions. This is Python's operator overloading. `@dataclass` generates `__init__`, `__repr__` and `__eq__`.
:::

```python
from dataclasses import dataclass

@dataclass(frozen=True)                    # frozen: read-only and hashable
class Vector:
    x: int
    y: int
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)

v = Vector(1, 2) + Vector(3, 4)
print(v, v == Vector(4, 6), len({v, Vector(4, 6)}))
```

```text
Vector(x=4, y=6) True 1
```

| Java | Python |
|---|---|
| `toString` | `__str__`, `__repr__` |
| `equals`, `hashCode` | `__eq__`, `__hash__` |
| `compareTo` | `__lt__` and others |
| `a == b` (identity) | `a is b` |
| `a.equals(b)` | `a == b` |
| `record` | `@dataclass(frozen=True)` |

**Say:** "Dunder methods connect my class with the language. `__eq__` defines `==`, and if I define it, I must also think about `__hash__`, as in Java."

**Real-life example:** a standard plug: any device with it fits the wall socket.

## 18.6 Objects on the stack, constructors and destructors

:::tip[In simple words]
In C++ the object itself can live in the variable. When the function ends, it cleans up after itself.
:::

:::note[Technical definition]
A C++ object can live on the **stack** (automatic) or the **heap** (`new`). The **destructor** `~Class()` runs at a **known moment**: at the end of the scope or at `delete`. Tying a resource to an object's lifetime is called **RAII**. There is no garbage collector.
:::

```cpp
#include <iostream>
#include <memory>
#include <string>
using namespace std;

class File {
    string name;
public:
    explicit File(string n) : name(n) { cout << "open " << name << "\n"; }
    ~File() { cout << "close " << name << "\n"; }
};

int main() {
    {
        File a("a.txt");                       // on the stack
        auto b = make_unique<File>("b.txt");   // on the heap, with an owner
        cout << "working\n";
    }                                          // both destroyed here
    cout << "end\n";
}
```

```text
open a.txt
open b.txt
working
close b.txt
close a.txt
end
```

| | Java | C++ |
|---|---|---|
| `Car c;` | an empty reference variable | a complete object (inside a function) |
| `Car d = c;` | copies the reference | **copies the object** |
| Clean-up | garbage collector, at some time | destructor, at a known time |
| Resource closing | try-with-resources | RAII |

> **Added: the rule of three, five and zero:** A class that manages raw memory itself needs its own destructor, copy constructor and copy assignment (three), plus the two move operations (five). Better: use `vector`, `string` and smart pointers, and write none (zero).

**Say:** "C++ destructors are deterministic, so I use RAII: the constructor acquires the resource and the destructor releases it. Smart pointers apply this to memory."

**Real-life example:** a hotel key card that switches off the lights as soon as you leave the room.

## 18.7 virtual functions and dynamic dispatch

:::tip[In simple words]
In Java, overriding always works. In C++ you must ask for it with `virtual`.
:::

:::note[Technical definition]
A non-virtual call is bound at **compile time** by the static type. A **`virtual`** function is bound at **run time**, usually through a **vtable**, when it is called through a pointer or reference. A **pure virtual** function (`= 0`) makes the class abstract.
:::

```cpp
#include <iostream>
#include <memory>
using namespace std;

struct Animal {
    void name() { cout << "animal\n"; }            // not virtual
    virtual void sound() { cout << "...\n"; }      // virtual
    virtual ~Animal() { cout << "~Animal\n"; }     // needed for delete through the base
};
struct Dog : Animal {
    void name() { cout << "dog\n"; }
    void sound() override { cout << "woof\n"; }
    ~Dog() override { cout << "~Dog\n"; }
};

int main() {
    unique_ptr<Animal> a = make_unique<Dog>();
    a->name();
    a->sound();
}
```

```text
animal
woof
~Dog
~Animal
```

| Trap | What happens |
|---|---|
| no virtual destructor | deleting through a base pointer is undefined behaviour |
| `Animal x = dog;` | **object slicing**: the Dog part is cut off |
| virtual call in a constructor | the base version runs, unlike in Java |

**Say:** "In C++ only virtual functions are dispatched at run time, usually with a vtable pointer in each object. A polymorphic base class needs a virtual destructor, or the derived part may not be destroyed properly."

**Real-life example:** calling a company's general number gives a standard answer. The direct extension (`virtual`) reaches the real person.

## 18.8 Access, friend and inheritance modes

:::tip[In simple words]
Private means private, except to a chosen friend.
:::

:::note[Technical definition]
Members of a `class` are **private** by default, those of a `struct` **public**. A **`friend`** function or class may access private members. Inheritance has a mode: `public`, `protected` or `private`, which limits how inherited members are visible.
:::

| | Java | C++ |
|---|---|---|
| Default member access | package | private in `class` |
| `protected` | subclasses and package | subclasses only |
| Special permission | none | `friend` |
| Inheritance mode | always public | public, protected, private |

**Say:** "The main differences are private by default, no package access, and friend. I use friend rarely, mostly for operators such as `<<`."

**Real-life example:** you give one trusted neighbour a key, not the whole street.

## 18.9 The diamond problem and virtual inheritance

:::tip[In simple words]
Two parents share one grandparent. Do you get one grandparent or two?
:::

:::note[Technical definition]
With normal multiple inheritance, the most derived object contains **two copies** of the common base, and access is ambiguous. **`virtual` inheritance** keeps one shared copy.
:::

```cpp
#include <iostream>
using namespace std;

struct Person { int age = 20; };
struct Student : virtual Person {};
struct Employee : virtual Person {};
struct Intern : Student, Employee {};

int main() {
    Intern i;
    i.age = 21;              // without virtual: "request for member is ambiguous"
    cout << i.Student::age << " " << i.Employee::age << "\n";
}
```

```text
21 21
```

| Language | Answer to the diamond |
|---|---|
| Java | no multiple inheritance of classes; conflicting default methods must be overridden |
| Python | MRO |
| C++ | virtual inheritance, or `Base::member` |

**Say:** "C++ allows multiple inheritance, so the common base can appear twice. Virtual inheritance keeps one copy. Java avoids the problem by allowing it only for interfaces."

**Real-life example:** two departments keep separate copies of your address. You move, and only one is updated. A shared record solves it.

## 18.10 Operator overloading and templates

:::tip[In simple words]
Teach `+` what it means for your class. Write one function for many types.
:::

:::note[Technical definition]
C++ lets a class define most operators. **Templates** create separate code for each type **at compile time**, unlike Java generics, which use one erased version.
:::

```cpp
#include <iostream>
using namespace std;

struct Complex {
    double re, im;
    Complex operator+(const Complex& o) const { return {re + o.re, im + o.im}; }
};
ostream& operator<<(ostream& os, const Complex& c) {
    return os << c.re << "+" << c.im << "i";
}

template <typename T>
T biggest(T a, T b) { return a > b ? a : b; }

int main() {
    cout << Complex{1, 2} + Complex{3, 4} << "\n";
    cout << biggest(3, 7) << " " << biggest(2.5, 1.5) << "\n";
}
```

```text
4+6i
7 2.5
```

**Say:** "Java has no user-defined operator overloading; only `+` for strings is built in. C++ templates are instantiated per type at compile time, so `T` can be `int`, while Java generics are erased and need `Integer`."

**Real-life example:** a cookie cutter (template) makes a real cookie for each dough. Java's generic box is always the same box with a different label.

## 18.11 One table for three languages

:::tip[In simple words]
The ideas travel. The spelling does not.
:::

:::note[Technical definition]
All three support the four pillars. They differ in binding, memory management, access control, and in how far they enforce the rules.
:::

| Topic | Java | Python | C++ |
|---|---|---|---|
| This object | `this`, optional | `self`, explicit | `this`, a pointer |
| Constructor | class name | `__init__` | class name |
| Destructor | none | `__del__`, avoid | `~Class`, reliable |
| Private | enforced | convention | enforced |
| Method overloading | yes | no | yes |
| Operator overloading | no | yes | yes |
| Overriding | by default | by default | only `virtual` |
| Stop overriding | `final` | `@final`, only for type checkers | `final` |
| Multiple inheritance | interfaces only | yes, MRO | yes |
| Abstract | `abstract`, `interface` | `ABC` | pure virtual |
| Generics | erased | type hints | templates |
| Memory | garbage collector | reference count and GC | manual, RAII |
| Type checking | compile time | run time | compile time |

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 18.11 One table for three languages" style="--w:878px"><svg id="de1dd7a272429" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 878.390625px;" viewBox="0 0 878.390625 393.46875" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#de1dd7a272429{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#de1dd7a272429 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#de1dd7a272429 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#de1dd7a272429 .error-icon{fill:var(--d-fill-3);}#de1dd7a272429 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#de1dd7a272429 .edge-thickness-normal{stroke-width:1px;}#de1dd7a272429 .edge-thickness-thick{stroke-width:3.5px;}#de1dd7a272429 .edge-pattern-solid{stroke-dasharray:0;}#de1dd7a272429 .edge-thickness-invisible{stroke-width:0;fill:none;}#de1dd7a272429 .edge-pattern-dashed{stroke-dasharray:3;}#de1dd7a272429 .edge-pattern-dotted{stroke-dasharray:2;}#de1dd7a272429 .marker{fill:var(--d-line);stroke:var(--d-line);}#de1dd7a272429 .marker.cross{stroke:var(--d-line);}#de1dd7a272429 svg{font-family:Inter Variable;font-size:14px;}#de1dd7a272429 p{margin:0;}#de1dd7a272429 .label{font-family:Inter Variable;color:var(--d-text);}#de1dd7a272429 .cluster-label text{fill:var(--d-text);}#de1dd7a272429 .cluster-label span{color:var(--d-text);}#de1dd7a272429 .cluster-label span p{background-color:transparent;}#de1dd7a272429 .label text,#de1dd7a272429 span{fill:var(--d-text);color:var(--d-text);}#de1dd7a272429 .node rect,#de1dd7a272429 .node circle,#de1dd7a272429 .node ellipse,#de1dd7a272429 .node polygon,#de1dd7a272429 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#de1dd7a272429 .rough-node .label text,#de1dd7a272429 .node .label text,#de1dd7a272429 .image-shape .label,#de1dd7a272429 .icon-shape .label{text-anchor:middle;}#de1dd7a272429 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#de1dd7a272429 .rough-node .label,#de1dd7a272429 .node .label,#de1dd7a272429 .image-shape .label,#de1dd7a272429 .icon-shape .label{text-align:center;}#de1dd7a272429 .node.clickable{cursor:pointer;}#de1dd7a272429 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#de1dd7a272429 .arrowheadPath{fill:#0b0b0b;}#de1dd7a272429 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#de1dd7a272429 .flowchart-link{stroke:var(--d-line);fill:none;}#de1dd7a272429 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#de1dd7a272429 .edgeLabel p{background-color:var(--d-fill-3);}#de1dd7a272429 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de1dd7a272429 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#de1dd7a272429 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#de1dd7a272429 .cluster text{fill:var(--d-text);}#de1dd7a272429 .cluster span{color:var(--d-text);}#de1dd7a272429 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#de1dd7a272429 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#de1dd7a272429 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#de1dd7a272429 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#de1dd7a272429 rect.text{fill:none;stroke-width:0;}#de1dd7a272429 .icon-shape,#de1dd7a272429 .image-shape{background-color:var(--d-fill-3);text-align:center;}#de1dd7a272429 .icon-shape p,#de1dd7a272429 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#de1dd7a272429 .icon-shape .label rect,#de1dd7a272429 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#de1dd7a272429 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#de1dd7a272429 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#de1dd7a272429 .node .neo-node{stroke:var(--d-border);}#de1dd7a272429 [data-look="neo"].node rect,#de1dd7a272429 [data-look="neo"].cluster rect,#de1dd7a272429 [data-look="neo"].node polygon{stroke:url(#de1dd7a272429-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de1dd7a272429 [data-look="neo"].swimlane.cluster rect{filter:none;}#de1dd7a272429 [data-look="neo"].node path{stroke:url(#de1dd7a272429-gradient);stroke-width:1px;}#de1dd7a272429 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de1dd7a272429 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#de1dd7a272429 [data-look="neo"].node circle{stroke:url(#de1dd7a272429-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de1dd7a272429 [data-look="neo"].node circle .state-start{fill:#000000;}#de1dd7a272429 [data-look="neo"].icon-shape .icon{fill:url(#de1dd7a272429-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de1dd7a272429 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#de1dd7a272429-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#de1dd7a272429 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="de1dd7a272429_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de1dd7a272429_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="de1dd7a272429_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="de1dd7a272429_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="de1dd7a272429_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de1dd7a272429_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="de1dd7a272429_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de1dd7a272429_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="de1dd7a272429_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de1dd7a272429_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="de1dd7a272429_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="de1dd7a272429_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"><path d="M361.407,164.68L324.172,183.562C286.938,202.443,212.469,240.206,175.234,264.337C138,288.469,138,298.969,138,304.219L138,309.469" id="de1dd7a272429-L_Q_J_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_J_0" data-points="W3sieCI6MzYxLjQwNjk1NjMxNTcyMzgsInkiOjE2NC42ODAzOTM4MTU3MjM4fSx7IngiOjEzOCwieSI6Mjc3Ljk2ODc1fSx7IngiOjEzOCwieSI6MzEzLjQ2ODc1fV0=" data-look="classic" marker-end="url(#de1dd7a272429_flowchart-v2-pointEnd)"></path><path d="M439.195,242.469L439.195,248.385C439.195,254.302,439.195,266.135,439.195,279.052C439.195,291.969,439.195,305.969,439.195,312.969L439.195,319.969" id="de1dd7a272429-L_Q_C_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_C_0" data-points="W3sieCI6NDM5LjE5NTMxMjUsInkiOjI0Mi40Njg3NX0seyJ4Ijo0MzkuMTk1MzEyNSwieSI6Mjc3Ljk2ODc1fSx7IngiOjQzOS4xOTUzMTI1LCJ5IjozMjMuOTY4NzV9XQ==" data-look="classic" marker-end="url(#de1dd7a272429_flowchart-v2-pointEnd)"></path><path d="M516.984,164.68L554.218,183.562C591.453,202.443,665.922,240.206,703.156,264.337C740.391,288.469,740.391,298.969,740.391,304.219L740.391,309.469" id="de1dd7a272429-L_Q_P_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_Q_P_0" data-points="W3sieCI6NTE2Ljk4MzY2ODY4NDI3NjIsInkiOjE2NC42ODAzOTM4MTU3MjM4fSx7IngiOjc0MC4zOTA2MjUsInkiOjI3Ny45Njg3NX0seyJ4Ijo3NDAuMzkwNjI1LCJ5IjozMTMuNDY4NzV9XQ==" data-look="classic" marker-end="url(#de1dd7a272429_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(138, 277.96875)"><g class="label" data-id="L_Q_J_0" transform="translate(-15.65625, -10.5)"><foreignObject width="31.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>Java</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(439.1953125, 277.96875)"><g class="label" data-id="L_Q_C_0" transform="translate(-14.3828125, -10.5)"><foreignObject width="28.765625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>C++</p></span></div></foreignObject></g></g><g class="edgeLabel" transform="translate(740.390625, 277.96875)"><g class="label" data-id="L_Q_P_0" transform="translate(-23.2734375, -10.5)"><foreignObject width="46.546875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>Python</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="de1dd7a272429-flowchart-Q-0" data-look="classic" transform="translate(439.1953125, 125.234375)"><polygon points="117.234375,0 234.46875,-117.234375 117.234375,-234.46875 0,-117.234375" class="label-container" transform="translate(-116.734375, 117.234375)"></polygon><g class="label" style="" transform="translate(-91.734375, -10.5)"><rect></rect><foreignObject width="183.46875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>How is the method chosen?</p></span></div></foreignObject></g></g><g class="node default" id="de1dd7a272429-flowchart-J-2" data-look="classic" transform="translate(138, 349.46875)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Run time, unless static, final or private</p></span></div></foreignObject></g></g><g class="node default" id="de1dd7a272429-flowchart-C-4" data-look="classic" transform="translate(439.1953125, 349.46875)"><rect class="basic label-container" style="" x="-121.1953125" y="-25.5" width="242.390625" height="51"></rect><g class="label" style="" transform="translate(-91.1953125, -10.5)"><rect></rect><foreignObject width="182.390625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Compile time, unless virtual</p></span></div></foreignObject></g></g><g class="node default" id="de1dd7a272429-flowchart-P-6" data-look="classic" transform="translate(740.390625, 349.46875)"><rect class="basic label-container" style="" x="-130" y="-36" width="260" height="72"></rect><g class="label" style="" transform="translate(-100, -21)"><rect></rect><foreignObject width="200" height="42"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table; white-space: break-spaces; line-height: 1.5; max-width: 200px; text-align: center; width: 200px;"><span class="nodeLabel"><p>Always at run time, along the MRO</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="de1dd7a272429-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="de1dd7a272429-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="de1dd7a272429-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

**Say:** "The concepts are the same. Java enforces them strictly, C++ gives control over memory and binding, and Python relies on conventions and duck typing. I name the concept first and then the syntax."

**Real-life example:** driving in three countries: the same skill, different signs and rules.

## 18.12 Quick revision

| Question | Java | Python | C++ |
|---|---|---|---|
| Diamond | interfaces only | MRO | virtual inheritance |
| Interface | `interface` | ABC, Protocol | all pure virtual |
| Clean up | try-with-resources | `with` | RAII |
| Equality | `equals` | `__eq__` | `operator==` |

## 18.13 Test yourself

1. What does `D.__mro__` show?
2. A C++ method without `virtual` is called through a base pointer. Which version runs?
3. How do you write a read-only attribute in Python?
4. When does a stack object's destructor run?
5. Why can Java write `List<Integer>` but not `List<int>`?

**Answers:** 1. The search order for methods. 2. The base version. 3. `@property` without a setter. 4. At the end of its scope. 5. Generics are erased to `Object`, so they need reference types.

*Sources: **Added**. The three playlists use Java only. Every program here was run with Python 3.11 and g++ (C++17).*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [OOP in Java (Hindi)](https://www.youtube.com/playlist?list=PLqleLpAMfxGCbdaJ6SoExDfHrTfRDeWeG) by Learn Coding, [Object Oriented Programming](https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk) by Kunal Kushwaha, and [Java tutorial](https://www.youtube.com/playlist?list=PLsyeobzWxl7oa1WO9n4cP3OY9nOtUcZIg) by Telusko, with corrections and additions.

</div>
