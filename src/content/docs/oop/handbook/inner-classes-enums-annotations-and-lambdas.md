---
title: "Inner Classes, Enums, Annotations and Lambdas"
description: "A class that is useful only to one other class can live inside it."
head: [{"tag":"title","content":"Inner Classes, Enums, Annotations and Lambdas | Object-Oriented Programming notes"},{"tag":"style","content":"html:root{--hue:165}"}]
sidebar: {"label":"11. Inner Classes, Enums, Annotations and Lambdas","order":11}
---

<nav class="doc-tabs" aria-label="Object-Oriented Programming documents" data-pagefind-ignore><a href="/oop/handbook/" aria-current="true">Handbook</a><a href="/oop/interview/">Interview</a><a href="/oop/visual/">Visual guide</a><a href="/oop/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Java 25, with Python and C++</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Object_Oriented_Programming_Learning_Handbook.pdf">Handbook PDF</a></p>

Kunal 7 and all the Telusko lectures listed here could not be downloaded. Kunal's notes and code on enums, his lecture 6 on lambdas, and standard Java are used.

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 11. Inner Classes, Enums, Annotations and Lambdas" style="--w:777px"><svg id="d760fe75e23f0" width="100%" xmlns="http://www.w3.org/2000/svg" class="mindmapDiagram" style="max-width: 776.9464721679688px;" viewBox="5 5 776.9464721679688 416.7779541015625" role="graphics-document document" aria-roledescription="mindmap"><style>#d760fe75e23f0{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#d760fe75e23f0 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#d760fe75e23f0 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#d760fe75e23f0 .error-icon{fill:var(--d-fill-3);}#d760fe75e23f0 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#d760fe75e23f0 .edge-thickness-normal{stroke-width:1px;}#d760fe75e23f0 .edge-thickness-thick{stroke-width:3.5px;}#d760fe75e23f0 .edge-pattern-solid{stroke-dasharray:0;}#d760fe75e23f0 .edge-thickness-invisible{stroke-width:0;fill:none;}#d760fe75e23f0 .edge-pattern-dashed{stroke-dasharray:3;}#d760fe75e23f0 .edge-pattern-dotted{stroke-dasharray:2;}#d760fe75e23f0 .marker{fill:var(--d-line);stroke:var(--d-line);}#d760fe75e23f0 .marker.cross{stroke:var(--d-line);}#d760fe75e23f0 svg{font-family:Inter Variable;font-size:14px;}#d760fe75e23f0 p{margin:0;}#d760fe75e23f0 .edge{stroke-width:3;}#d760fe75e23f0 .section--1 rect,#d760fe75e23f0 .section--1 path,#d760fe75e23f0 .section--1 circle,#d760fe75e23f0 .section--1 polygon,#d760fe75e23f0 .section--1 path{fill:var(--d-fill);}#d760fe75e23f0 .section--1 text{fill:var(--d-text);}#d760fe75e23f0 .section--1 span{color:var(--d-text);}#d760fe75e23f0 .node-icon--1{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge--1{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth--1{stroke-width:17;}#d760fe75e23f0 .section--1 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge--1{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 text{fill:var(--d-text);}#d760fe75e23f0 .section-0 rect,#d760fe75e23f0 .section-0 path,#d760fe75e23f0 .section-0 circle,#d760fe75e23f0 .section-0 polygon,#d760fe75e23f0 .section-0 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-0 text{fill:var(--d-text);}#d760fe75e23f0 .section-0 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-0{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-0{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-0{stroke-width:14;}#d760fe75e23f0 .section-0 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-0{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 text{fill:var(--d-text);}#d760fe75e23f0 .section-1 rect,#d760fe75e23f0 .section-1 path,#d760fe75e23f0 .section-1 circle,#d760fe75e23f0 .section-1 polygon,#d760fe75e23f0 .section-1 path{fill:var(--d-fill);}#d760fe75e23f0 .section-1 text{fill:var(--d-text);}#d760fe75e23f0 .section-1 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-1{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-1{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth-1{stroke-width:11;}#d760fe75e23f0 .section-1 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-1{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 text{fill:var(--d-text);}#d760fe75e23f0 .section-2 rect,#d760fe75e23f0 .section-2 path,#d760fe75e23f0 .section-2 circle,#d760fe75e23f0 .section-2 polygon,#d760fe75e23f0 .section-2 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-2 text{fill:var(--d-text);}#d760fe75e23f0 .section-2 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-2{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-2{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-2{stroke-width:8;}#d760fe75e23f0 .section-2 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-2{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 text{fill:var(--d-text);}#d760fe75e23f0 .section-3 rect,#d760fe75e23f0 .section-3 path,#d760fe75e23f0 .section-3 circle,#d760fe75e23f0 .section-3 polygon,#d760fe75e23f0 .section-3 path{fill:var(--d-fill);}#d760fe75e23f0 .section-3 text{fill:var(--d-text);}#d760fe75e23f0 .section-3 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-3{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-3{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth-3{stroke-width:5;}#d760fe75e23f0 .section-3 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-3{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 text{fill:var(--d-text);}#d760fe75e23f0 .section-4 rect,#d760fe75e23f0 .section-4 path,#d760fe75e23f0 .section-4 circle,#d760fe75e23f0 .section-4 polygon,#d760fe75e23f0 .section-4 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-4 text{fill:var(--d-text);}#d760fe75e23f0 .section-4 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-4{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-4{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-4{stroke-width:2;}#d760fe75e23f0 .section-4 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-4{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 text{fill:var(--d-text);}#d760fe75e23f0 .section-5 rect,#d760fe75e23f0 .section-5 path,#d760fe75e23f0 .section-5 circle,#d760fe75e23f0 .section-5 polygon,#d760fe75e23f0 .section-5 path{fill:var(--d-fill);}#d760fe75e23f0 .section-5 text{fill:var(--d-text);}#d760fe75e23f0 .section-5 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-5{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-5{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth-5{stroke-width:-1;}#d760fe75e23f0 .section-5 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-5{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 text{fill:var(--d-text);}#d760fe75e23f0 .section-6 rect,#d760fe75e23f0 .section-6 path,#d760fe75e23f0 .section-6 circle,#d760fe75e23f0 .section-6 polygon,#d760fe75e23f0 .section-6 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-6 text{fill:var(--d-text);}#d760fe75e23f0 .section-6 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-6{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-6{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-6{stroke-width:-4;}#d760fe75e23f0 .section-6 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-6{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 text{fill:var(--d-text);}#d760fe75e23f0 .section-7 rect,#d760fe75e23f0 .section-7 path,#d760fe75e23f0 .section-7 circle,#d760fe75e23f0 .section-7 polygon,#d760fe75e23f0 .section-7 path{fill:var(--d-fill);}#d760fe75e23f0 .section-7 text{fill:var(--d-text);}#d760fe75e23f0 .section-7 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-7{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-7{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth-7{stroke-width:-7;}#d760fe75e23f0 .section-7 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-7{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 text{fill:var(--d-text);}#d760fe75e23f0 .section-8 rect,#d760fe75e23f0 .section-8 path,#d760fe75e23f0 .section-8 circle,#d760fe75e23f0 .section-8 polygon,#d760fe75e23f0 .section-8 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-8 text{fill:var(--d-text);}#d760fe75e23f0 .section-8 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-8{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-8{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-8{stroke-width:-10;}#d760fe75e23f0 .section-8 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-8{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 text{fill:var(--d-text);}#d760fe75e23f0 .section-9 rect,#d760fe75e23f0 .section-9 path,#d760fe75e23f0 .section-9 circle,#d760fe75e23f0 .section-9 polygon,#d760fe75e23f0 .section-9 path{fill:var(--d-fill);}#d760fe75e23f0 .section-9 text{fill:var(--d-text);}#d760fe75e23f0 .section-9 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-9{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-9{stroke:var(--d-fill);}#d760fe75e23f0 .edge-depth-9{stroke-width:-13;}#d760fe75e23f0 .section-9 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 polygon{fill:var(--d-fill);stroke:var(--d-fill);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-9{stroke:var(--d-fill);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 text{fill:var(--d-text);}#d760fe75e23f0 .section-10 rect,#d760fe75e23f0 .section-10 path,#d760fe75e23f0 .section-10 circle,#d760fe75e23f0 .section-10 polygon,#d760fe75e23f0 .section-10 path{fill:var(--d-fill-2);}#d760fe75e23f0 .section-10 text{fill:var(--d-text);}#d760fe75e23f0 .section-10 span{color:var(--d-text);}#d760fe75e23f0 .node-icon-10{font-size:40px;color:var(--d-text);}#d760fe75e23f0 .section-edge-10{stroke:var(--d-fill-2);}#d760fe75e23f0 .edge-depth-10{stroke-width:-16;}#d760fe75e23f0 .section-10 line{stroke:var(--d-border);stroke-width:3;}#d760fe75e23f0 .disabled,#d760fe75e23f0 .disabled circle,#d760fe75e23f0 .disabled text{fill:lightgray;}#d760fe75e23f0 .disabled text{fill:#efefef;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 polygon{fill:var(--d-fill-2);stroke:var(--d-fill-2);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].section-edge-10{stroke:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 text{fill:var(--d-text);}#d760fe75e23f0 .section-root rect,#d760fe75e23f0 .section-root path,#d760fe75e23f0 .section-root circle,#d760fe75e23f0 .section-root polygon{fill:var(--d-fill-2);}#d760fe75e23f0 .section-root text{fill:var(--d-text);}#d760fe75e23f0 .section-root span{color:var(--d-text);}#d760fe75e23f0 .icon-container{height:100%;display:flex;justify-content:center;align-items:center;}#d760fe75e23f0 .edge{fill:none;}#d760fe75e23f0 .mindmap-node-label{dy:1em;alignment-baseline:middle;text-anchor:middle;dominant-baseline:middle;text-align:center;}#d760fe75e23f0 [data-look="neo"].mindmap-node{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-root rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-root path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-root circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-root polygon{fill:var(--d-fill-2);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-root .text-inner-tspan{fill:var(--d-text);}#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section--1 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section--1 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-0 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-0 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-1 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-1 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-2 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-2 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-3 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-3 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-4 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-4 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-5 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-5 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-6 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-6 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-7 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-7 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-8 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-8 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-9 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-9 line{stroke-width:0;}#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 rect,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 path,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 circle,#d760fe75e23f0 [data-look="neo"].mindmap-node.section-10 polygon{stroke:url(#d760fe75e23f0-gradient);fill:var(--d-fill);}#d760fe75e23f0 .section-10 line{stroke-width:0;}#d760fe75e23f0 .node .neo-node{stroke:var(--d-border);}#d760fe75e23f0 [data-look="neo"].node rect,#d760fe75e23f0 [data-look="neo"].cluster rect,#d760fe75e23f0 [data-look="neo"].node polygon{stroke:url(#d760fe75e23f0-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 [data-look="neo"].swimlane.cluster rect{filter:none;}#d760fe75e23f0 [data-look="neo"].node path{stroke:url(#d760fe75e23f0-gradient);stroke-width:1px;}#d760fe75e23f0 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#d760fe75e23f0 [data-look="neo"].node circle{stroke:url(#d760fe75e23f0-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 [data-look="neo"].node circle .state-start{fill:#000000;}#d760fe75e23f0 [data-look="neo"].icon-shape .icon{fill:url(#d760fe75e23f0-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#d760fe75e23f0-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#d760fe75e23f0 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}</style><g><marker id="d760fe75e23f0_mindmap-pointEnd" class="marker mindmap" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d760fe75e23f0_mindmap-pointStart" class="marker mindmap" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="d760fe75e23f0_mindmap-pointEnd-margin" class="marker mindmap" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="d760fe75e23f0_mindmap-pointStart-margin" class="marker mindmap" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><g class="subgraphs"></g><g class="edgePaths"><path d="M415.812,205.174L424.476,199.816C433.14,194.459,450.468,183.745,467.796,173.03C485.124,162.316,502.452,151.601,511.116,146.244L519.78,140.887" id="d760fe75e23f0-edge_0_1" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_1" data-points="W3sieCI6NDE1LjgxMjE2NTQxMDc0OTIzLCJ5IjoyMDUuMTczNjM4OTQ4MjkwMX0seyJ4Ijo0NjcuNzk2MjkyNTM4MjAyMzUsInkiOjE3My4wMzAyMjc4MTI5NzU5N30seyJ4Ijo1MTkuNzgwNDE5NjY1NjU1NSwieSI6MTQwLjg4NjgxNjY3NzY2MTg0fV0=" data-look="classic"></path><path d="M544.828,141.599L550.095,145.285C555.363,148.971,565.898,156.344,576.432,163.717C586.967,171.089,597.502,178.462,602.769,182.148L608.037,185.834" id="d760fe75e23f0-edge_1_2" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_2" data-points="W3sieCI6NTQ0LjgyNzkyNDgzMzQ1MSwieSI6MTQxLjU5ODY2ODM4NjI0NzgyfSx7IngiOjU3Ni40MzI0MDI5NDQ5NTA0LCJ5IjoxNjMuNzE2NTQzOTQ0MTE3fSx7IngiOjYwOC4wMzY4ODEwNTY0NDk3LCJ5IjoxODUuODM0NDE5NTAxOTg2Mn1d" data-look="classic"></path><path d="M543.039,122.287L547.082,118.163C551.125,114.038,559.211,105.79,567.297,97.542C575.383,89.294,583.469,81.046,587.512,76.921L591.555,72.797" id="d760fe75e23f0-edge_1_3" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_3" data-points="W3sieCI6NTQzLjAzOTIxMDMzNzg1MzUsInkiOjEyMi4yODY2NzM3OTY2NjAzN30seyJ4Ijo1NjcuMjk3MDk0NjgyMjU1LCJ5Ijo5Ny41NDIwMzIwMzIxNjgwNH0seyJ4Ijo1OTEuNTU0OTc5MDI2NjU2NCwieSI6NzIuNzk3MzkwMjY3Njc1NzF9XQ==" data-look="classic"></path><path d="M521.007,123.405L516.322,119.508C511.637,115.611,502.266,107.817,492.896,100.022C483.526,92.228,474.156,84.433,469.471,80.536L464.786,76.639" id="d760fe75e23f0-edge_1_4" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_4" data-points="W3sieCI6NTIxLjAwNjcwNjk3ODMzMDMsInkiOjEyMy40MDU0OTk4OTUyNjkzfSx7IngiOjQ5Mi44OTYzODYyMDQzNjAzLCJ5IjoxMDAuMDIyMTgzMDA0NzEyNzZ9LHsieCI6NDY0Ljc4NjA2NTQzMDM5MDM1LCJ5Ijo3Ni42Mzg4NjYxMTQxNTYyMn1d" data-look="classic"></path><path d="M547.508,132.044L560.022,131.246C572.537,130.449,597.565,128.853,622.594,127.258C647.623,125.663,672.651,124.068,685.166,123.27L697.68,122.472" id="d760fe75e23f0-edge_1_5" class="edge-thickness-normal edge-pattern-solid edge section-edge-0 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_1_5" data-points="W3sieCI6NTQ3LjUwODEwODUxODAyMDMsInkiOjEzMi4wNDM5NjYxNDgwOTZ9LHsieCI6NjIyLjU5NDAzODk2OTk0NzEsInkiOjEyNy4yNTgxMTAxMjczNjg0N30seyJ4Ijo2OTcuNjc5OTY5NDIxODczOCwieSI6MTIyLjQ3MjI1NDEwNjY0MDk1fV0=" data-look="classic"></path><path d="M410.247,226.225L414.474,233.961C418.701,241.698,427.155,257.17,435.61,272.642C444.064,288.114,452.519,303.586,456.746,311.322L460.973,319.058" id="d760fe75e23f0-edge_0_6" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_6" data-points="W3sieCI6NDEwLjI0NjcyNjQ4MTMzNzc2LCJ5IjoyMjYuMjI1NDA4NzgzMTMwMTV9LHsieCI6NDM1LjYwOTg4NTU1OTM4NjcsInkiOjI3Mi42NDE5MzYyMjUwODE4fSx7IngiOjQ2MC45NzMwNDQ2Mzc0MzU3LCJ5IjozMTkuMDU4NDYzNjY3MDMzNDR9XQ==" data-look="classic"></path><path d="M482.785,328.864L492.41,326.653C502.036,324.443,521.286,320.022,540.537,315.6C559.788,311.179,579.038,306.758,588.664,304.547L598.289,302.337" id="d760fe75e23f0-edge_6_7" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_6_7" data-points="W3sieCI6NDgyLjc4NTA2NTQ4MTEyNjUsInkiOjMyOC44NjM5NDY1Nzk2NTkzNH0seyJ4Ijo1NDAuNTM2OTQ3MzQwNDExNCwieSI6MzE1LjYwMDMwOTc4ODc4MzJ9LHsieCI6NTk4LjI4ODgyOTE5OTY5NjQsInkiOjMwMi4zMzY2NzI5OTc5MDcwNH1d" data-look="classic"></path><path d="M480.863,340.207L486.798,343.94C492.734,347.673,504.604,355.139,516.475,362.605C528.346,370.071,540.216,377.537,546.151,381.27L552.087,385.003" id="d760fe75e23f0-edge_6_8" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_6_8" data-points="W3sieCI6NDgwLjg2MzEyMTIzNTM5NjIsInkiOjM0MC4yMDc0MzMxNjM3OTc2NX0seyJ4Ijo1MTYuNDc0OTYyOTk3MjgyNCwieSI6MzYyLjYwNTA3ODkzMzE0NTE0fSx7IngiOjU1Mi4wODY4MDQ3NTkxNjg3LCJ5IjozODUuMDAyNzI0NzAyNDkyNn1d" data-look="classic"></path><path d="M456.165,341.22L451.046,345.058C445.926,348.897,435.688,356.573,425.45,364.25C415.212,371.926,404.974,379.603,399.855,383.441L394.736,387.279" id="d760fe75e23f0-edge_6_9" class="edge-thickness-normal edge-pattern-solid edge section-edge-1 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_6_9" data-points="W3sieCI6NDU2LjE2NDU1NjExNTkyMjY2LCJ5IjozNDEuMjIwMDM1MzU1NjU5NTV9LHsieCI6NDI1LjQ1MDM2MzYzNDA1MTksInkiOjM2NC4yNDk3MzI3MjUwMjM5M30seyJ4IjozOTQuNzM2MTcxMTUyMTgxMSwieSI6Mzg3LjI3OTQzMDA5NDM4ODN9XQ==" data-look="classic"></path><path d="M388.913,218.066L378.626,221.706C368.339,225.346,347.764,232.626,327.19,239.905C306.615,247.185,286.041,254.465,275.754,258.105L265.466,261.745" id="d760fe75e23f0-edge_0_10" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_10" data-points="W3sieCI6Mzg4LjkxMzE5MzM2ODEwNTUsInkiOjIxOC4wNjU4MjU0MDYyMTA5Nn0seyJ4IjozMjcuMTg5Nzc5NDc5OTc3MjMsInkiOjIzOS45MDU0MTUwNjY0MTAxN30seyJ4IjoyNjUuNDY2MzY1NTkxODQ4OTYsInkiOjI2MS43NDUwMDQ3MjY2MDk0fV0=" data-look="classic"></path><path d="M241.576,255.349L238.137,251.329C234.699,247.308,227.821,239.268,220.944,231.227C214.067,223.186,207.19,215.145,203.751,211.125L200.312,207.104" id="d760fe75e23f0-edge_10_11" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_10_11" data-points="W3sieCI6MjQxLjU3NTc0NTYzMTg0NDcsInkiOjI1NS4zNDkyMjIyMDQ2MDA5fSx7IngiOjIyMC45NDQwMTAzMjQwNDQ3NywieSI6MjMxLjIyNjgyMzg4MDg4OTI0fSx7IngiOjIwMC4zMTIyNzUwMTYyNDQ4MywieSI6MjA3LjEwNDQyNTU1NzE3NzZ9XQ==" data-look="classic"></path><path d="M244.252,279.976L241.917,284.343C239.582,288.71,234.912,297.444,230.241,306.178C225.571,314.912,220.9,323.646,218.565,328.013L216.23,332.38" id="d760fe75e23f0-edge_10_12" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_10_12" data-points="W3sieCI6MjQ0LjI1MjIyMzUxNjQwMTk4LCJ5IjoyNzkuOTc2MDc3ODAzODcwODV9LHsieCI6MjMwLjI0MTE4NDIyOTM3NjI0LCJ5IjozMDYuMTc4MDAyMzM3OTUyNH0seyJ4IjoyMTYuMjMwMTQ0OTQyMzUwNSwieSI6MzMyLjM3OTkyNjg3MjAzNH1d" data-look="classic"></path><path d="M236.351,267.631L225.731,268.257C215.11,268.883,193.868,270.135,172.627,271.387C151.385,272.639,130.144,273.89,119.523,274.516L108.902,275.142" id="d760fe75e23f0-edge_10_13" class="edge-thickness-normal edge-pattern-solid edge section-edge-2 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_10_13" data-points="W3sieCI6MjM2LjM1MTQ0MjI0NTgyNTcsInkiOjI2Ny42MzA5ODUyNTc1NzY2fSx7IngiOjE3Mi42MjY2ODc4MDc2NjE4OCwieSI6MjcxLjM4NjY1MTcxMjM2OTd9LHsieCI6MTA4LjkwMTkzMzM2OTQ5ODA3LCJ5IjoyNzUuMTQyMzE4MTY3MTYyODR9XQ==" data-look="classic"></path><path d="M391.606,203.37L383.861,196.813C376.116,190.256,360.627,177.143,345.137,164.029C329.648,150.915,314.158,137.802,306.413,131.245L298.669,124.688" id="d760fe75e23f0-edge_0_14" class="edge-thickness-normal edge-pattern-solid edge section-edge-3 edge-depth-1" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_0_14" data-points="W3sieCI6MzkxLjYwNTkwOTIzMzU5MTgzLCJ5IjoyMDMuMzcwMTM5ODYyNDg0NjV9LHsieCI6MzQ1LjEzNzI5ODM2NjU4MTU1LCJ5IjoxNjQuMDI5MTE2MDMxNzA0MDZ9LHsieCI6Mjk4LjY2ODY4NzQ5OTU3MTI2LCJ5IjoxMjQuNjg4MDkyMjAwOTIzNDh9XQ==" data-look="classic"></path><path d="M272.386,112.772L259.295,110.81C246.204,108.847,220.023,104.922,193.841,100.998C167.659,97.073,141.477,93.148,128.386,91.185L115.295,89.223" id="d760fe75e23f0-edge_14_15" class="edge-thickness-normal edge-pattern-solid edge section-edge-3 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_14_15" data-points="W3sieCI6MjcyLjM4NjI1MTQ1NDkwNjQsInkiOjExMi43NzIxMTA5MjYwNTQwNH0seyJ4IjoxOTMuODQwNzE3MjU2ODI5NTIsInkiOjEwMC45OTc1MTEyNDIxNjk5OX0seyJ4IjoxMTUuMjk1MTgzMDU4NzUyNjMsInkiOjg5LjIyMjkxMTU1ODI4NTk0fV0=" data-look="classic"></path><path d="M284.512,100.243L283.67,95.66C282.829,91.078,281.146,81.913,279.463,72.748C277.781,63.583,276.098,54.418,275.256,49.836L274.415,45.253" id="d760fe75e23f0-edge_14_16" class="edge-thickness-normal edge-pattern-solid edge section-edge-3 edge-depth-3" style="undefined;;;undefined" data-edge="true" data-et="edge" data-id="edge_14_16" data-points="W3sieCI6Mjg0LjUxMTYxNTAxMDQ2ODgsInkiOjEwMC4yNDI1MTExMjMwMjYwNX0seyJ4IjoyNzkuNDYzMzA4MDUwNzkzMSwieSI6NzIuNzQ3OTQxMTAyNjc1Njd9LHsieCI6Mjc0LjQxNTAwMTA5MTExNzQsInkiOjQ1LjI1MzM3MTA4MjMyNTI5fV0=" data-look="classic"></path></g><g class="edgeLabels"><g class="edgeLabel"><g class="label" data-id="edge_0_1" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_2" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_3" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_4" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_1_5" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_0_6" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_6_7" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_6_8" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_6_9" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_0_10" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_10_11" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_10_12" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_10_13" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_0_14" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_14_15" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g><g class="edgeLabel"><g class="label" data-id="edge_14_16" transform="translate(0, 0)"><foreignObject width="0" height="0"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"></span></div></foreignObject></g></g></g><g class="nodes"><g class="node mindmap-node section-root section--1" id="d760fe75e23f0-node_0" data-look="classic" transform="translate(403.05409971950405, 213.0623498580568)"><circle class="basic label-container" style="" r="54.5703125" cx="0" cy="0"></circle><g class="label" style="" transform="translate(-44.5703125, -10.5)"><rect></rect><foreignObject width="89.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Special types</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d760fe75e23f0-node_1" data-look="classic" transform="translate(532.5384853569007, 132.99810576789514)"><path id="d760fe75e23f0-node_1" class="node-bkg node-0" style="" d="M-63.6328125 10.5 v-21 q0,-5 5,-5 h117.265625 q5,0 5,5 v21 q0,5 -5,5 h-117.265625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-63.6328125" y1="15.5" x2="63.6328125" y2="15.5"></line><g class="label" style="" transform="translate(-43.6328125, -10.5)"><rect></rect><foreignObject width="87.265625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Inner classes</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d760fe75e23f0-node_2" data-look="classic" transform="translate(620.3263205330001, 194.43498212033887)"><path id="d760fe75e23f0-node_2" class="node-bkg node-0" style="" d="M-47.5390625 10.5 v-21 q0,-5 5,-5 h85.078125 q5,0 5,5 v21 q0,5 -5,5 h-85.078125 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-47.5390625" y1="15.5" x2="47.5390625" y2="15.5"></line><g class="label" style="" transform="translate(-27.5390625, -10.5)"><rect></rect><foreignObject width="55.078125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Member</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d760fe75e23f0-node_3" data-look="classic" transform="translate(602.0557040076093, 62.085958296440936)"><path id="d760fe75e23f0-node_3" class="node-bkg node-0" style="" d="M-63.203125 10.5 v-21 q0,-5 5,-5 h116.40625 q5,0 5,5 v21 q0,5 -5,5 h-116.40625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-63.203125" y1="15.5" x2="63.203125" y2="15.5"></line><g class="label" style="" transform="translate(-43.203125, -10.5)"><rect></rect><foreignObject width="86.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Static nested</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d760fe75e23f0-node_4" data-look="classic" transform="translate(453.2542870518199, 67.04626024153038)"><path id="d760fe75e23f0-node_4" class="node-bkg node-0" style="" d="M-37.8515625 10.5 v-21 q0,-5 5,-5 h65.703125 q5,0 5,5 v21 q0,5 -5,5 h-65.703125 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-37.8515625" y1="15.5" x2="37.8515625" y2="15.5"></line><g class="label" style="" transform="translate(-17.8515625, -10.5)"><rect></rect><foreignObject width="35.703125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Local</p></span></div></foreignObject></g></g><g class="node mindmap-node section-0" id="d760fe75e23f0-node_5" data-look="classic" transform="translate(712.6495925829935, 121.5181144868418)"><path id="d760fe75e23f0-node_5" class="node-bkg node-0" style="" d="M-59.296875 10.5 v-21 q0,-5 5,-5 h108.59375 q5,0 5,5 v21 q0,5 -5,5 h-108.59375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-59.296875" y1="15.5" x2="59.296875" y2="15.5"></line><g class="label" style="" transform="translate(-39.296875, -10.5)"><rect></rect><foreignObject width="78.59375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Anonymous</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d760fe75e23f0-node_6" data-look="classic" transform="translate(468.1656713992694, 332.2215225921068)"><path id="d760fe75e23f0-node_6" class="node-bkg node-0" style="" d="M-38.6171875 10.5 v-21 q0,-5 5,-5 h67.234375 q5,0 5,5 v21 q0,5 -5,5 h-67.234375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-38.6171875" y1="15.5" x2="38.6171875" y2="15.5"></line><g class="label" style="" transform="translate(-18.6171875, -10.5)"><rect></rect><foreignObject width="37.234375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Enum</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d760fe75e23f0-node_7" data-look="classic" transform="translate(612.9082232815534, 298.9790969854596)"><path id="d760fe75e23f0-node_7" class="node-bkg node-0" style="" d="M-53.453125 10.5 v-21 q0,-5 5,-5 h96.90625 q5,0 5,5 v21 q0,5 -5,5 h-96.90625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-53.453125" y1="15.5" x2="53.453125" y2="15.5"></line><g class="label" style="" transform="translate(-33.453125, -10.5)"><rect></rect><foreignObject width="66.90625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Constants</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d760fe75e23f0-node_8" data-look="classic" transform="translate(564.7842545952955, 392.9886352741835)"><path id="d760fe75e23f0-node_8" class="node-bkg node-0" style="" d="M-84.6953125 10.5 v-21 q0,-5 5,-5 h159.390625 q5,0 5,5 v21 q0,5 -5,5 h-159.390625 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-84.6953125" y1="15.5" x2="84.6953125" y2="15.5"></line><g class="label" style="" transform="translate(-64.6953125, -10.5)"><rect></rect><foreignObject width="129.390625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Fields and methods</p></span></div></foreignObject></g></g><g class="node mindmap-node section-1" id="d760fe75e23f0-node_9" data-look="classic" transform="translate(382.73505586883437, 396.27794285794107)"><path id="d760fe75e23f0-node_9" class="node-bkg node-0" style="" d="M-41.484375 10.5 v-21 q0,-5 5,-5 h72.96875 q5,0 5,5 v21 q0,5 -5,5 h-72.96875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-41.484375" y1="15.5" x2="41.484375" y2="15.5"></line><g class="label" style="" transform="translate(-21.484375, -10.5)"><rect></rect><foreignObject width="42.96875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>switch</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d760fe75e23f0-node_10" data-look="classic" transform="translate(251.3254592404504, 266.74848027476355)"><path id="d760fe75e23f0-node_10" class="node-bkg node-0" style="" d="M-55.875 10.5 v-21 q0,-5 5,-5 h101.75 q5,0 5,5 v21 q0,5 -5,5 h-101.75 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-55.875" y1="15.5" x2="55.875" y2="15.5"></line><g class="label" style="" transform="translate(-35.875, -10.5)"><rect></rect><foreignObject width="71.75" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Annotation</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d760fe75e23f0-node_11" data-look="classic" transform="translate(190.56256140763912, 195.70516748701493)"><path id="d760fe75e23f0-node_11" class="node-bkg node-0" style="" d="M-48.7421875 10.5 v-21 q0,-5 5,-5 h87.484375 q5,0 5,5 v21 q0,5 -5,5 h-87.484375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-48.7421875" y1="15.5" x2="48.7421875" y2="15.5"></line><g class="label" style="" transform="translate(-28.7421875, -10.5)"><rect></rect><foreignObject width="57.484375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Override</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d760fe75e23f0-node_12" data-look="classic" transform="translate(209.15690921830208, 345.6075244011413)"><path id="d760fe75e23f0-node_12" class="node-bkg node-0" style="" d="M-58.609375 10.5 v-21 q0,-5 5,-5 h107.21875 q5,0 5,5 v21 q0,5 -5,5 h-107.21875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-58.609375" y1="15.5" x2="58.609375" y2="15.5"></line><g class="label" style="" transform="translate(-38.609375, -10.5)"><rect></rect><foreignObject width="77.21875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Deprecated</p></span></div></foreignObject></g></g><g class="node mindmap-node section-2" id="d760fe75e23f0-node_13" data-look="classic" transform="translate(93.92791637487335, 276.0248231499759)"><path id="d760fe75e23f0-node_13" class="node-bkg node-0" style="" d="M-45.5 10.5 v-21 q0,-5 5,-5 h81 q5,0 5,5 v21 q0,5 -5,5 h-81 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-45.5" y1="15.5" x2="45.5" y2="15.5"></line><g class="label" style="" transform="translate(-25.5, -10.5)"><rect></rect><foreignObject width="51" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Custom</p></span></div></foreignObject></g></g><g class="node mindmap-node section-3" id="d760fe75e23f0-node_14" data-look="classic" transform="translate(287.22049701365904, 114.99588220535134)"><path id="d760fe75e23f0-node_14" class="node-bkg node-0" style="" d="M-46.5234375 10.5 v-21 q0,-5 5,-5 h83.046875 q5,0 5,5 v21 q0,5 -5,5 h-83.046875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-46.5234375" y1="15.5" x2="46.5234375" y2="15.5"></line><g class="label" style="" transform="translate(-26.5234375, -10.5)"><rect></rect><foreignObject width="53.046875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Lambda</p></span></div></foreignObject></g></g><g class="node mindmap-node section-3" id="d760fe75e23f0-node_15" data-look="classic" transform="translate(100.4609375, 86.99914027898865)"><path id="d760fe75e23f0-node_15" class="node-bkg node-0" style="" d="M-85.4609375 10.5 v-21 q0,-5 5,-5 h160.921875 q5,0 5,5 v21 q0,5 -5,5 h-160.921875 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-85.4609375" y1="15.5" x2="85.4609375" y2="15.5"></line><g class="label" style="" transform="translate(-65.4609375, -10.5)"><rect></rect><foreignObject width="130.921875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Functional interface</p></span></div></foreignObject></g></g><g class="node mindmap-node section-3" id="d760fe75e23f0-node_16" data-look="classic" transform="translate(271.70611908792716, 30.5)"><path id="d760fe75e23f0-node_16" class="node-bkg node-0" style="" d="M-79.171875 10.5 v-21 q0,-5 5,-5 h148.34375 q5,0 5,5 v21 q0,5 -5,5 h-148.34375 q-5,0 -5,-5 Z"></path><line class="node-line-" x1="-79.171875" y1="15.5" x2="79.171875" y2="15.5"></line><g class="label" style="" transform="translate(-59.171875, -10.5)"><rect></rect><foreignObject width="118.34375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel markdown-node-label"><p>Method reference</p></span></div></foreignObject></g></g></g></g><defs><filter id="d760fe75e23f0-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="d760fe75e23f0-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="d760fe75e23f0-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient><defs><linearGradient id="d760fe75e23f0-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></defs></svg></div>

## 11.1 The four kinds of nested classes

:::tip[In simple words]
A class that is useful only to one other class can live inside it.
:::

:::note[Technical definition]
A **nested class** is declared inside another. A **static nested class** has no outer instance. A non-static one is an **inner class** and holds a hidden reference to its outer object, so it can use its private members. A **local** class is declared in a method; an **anonymous** class has no name.
:::

| Kind | Needs outer object | Typical use |
|---|---|---|
| Static nested | no | Builder, `Map.Entry`, Node |
| Member inner | yes | Iterator of a collection |
| Local | yes, in an instance method | rare helper |
| Anonymous | yes, in an instance method | one-time implementation |

```java
class Car {
    private String model = "City";

    class Engine {                              // member inner class
        void start() { System.out.println(model + " engine on"); }
    }
    static class Manual {                       // static nested class
        void read() { System.out.println("Read the manual"); }
    }

    public static void main(String[] args) {
        Car car = new Car();
        Car.Engine e = car.new Engine();        // through a car
        e.start();
        new Car.Manual().read();                // no car needed
    }
}
```

```text
City engine on
Read the manual
```

<div class="diagram" data-pagefind-ignore tabindex="0" role="group" aria-label="Diagram: 11.1 The four kinds of nested classes" style="--w:769px"><svg id="dbb873669e093" width="100%" xmlns="http://www.w3.org/2000/svg" class="flowchart" style="max-width: 769.234375px;" viewBox="0 0 769.234375 137" role="graphics-document document" aria-roledescription="flowchart-v2"><style>#dbb873669e093{font-family:Inter Variable;font-size:14px;fill:var(--d-text);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#dbb873669e093 .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#dbb873669e093 .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#dbb873669e093 .error-icon{fill:var(--d-fill-3);}#dbb873669e093 .error-text{fill:#0e0d0c;stroke:#0e0d0c;}#dbb873669e093 .edge-thickness-normal{stroke-width:1px;}#dbb873669e093 .edge-thickness-thick{stroke-width:3.5px;}#dbb873669e093 .edge-pattern-solid{stroke-dasharray:0;}#dbb873669e093 .edge-thickness-invisible{stroke-width:0;fill:none;}#dbb873669e093 .edge-pattern-dashed{stroke-dasharray:3;}#dbb873669e093 .edge-pattern-dotted{stroke-dasharray:2;}#dbb873669e093 .marker{fill:var(--d-line);stroke:var(--d-line);}#dbb873669e093 .marker.cross{stroke:var(--d-line);}#dbb873669e093 svg{font-family:Inter Variable;font-size:14px;}#dbb873669e093 p{margin:0;}#dbb873669e093 .label{font-family:Inter Variable;color:var(--d-text);}#dbb873669e093 .cluster-label text{fill:var(--d-text);}#dbb873669e093 .cluster-label span{color:var(--d-text);}#dbb873669e093 .cluster-label span p{background-color:transparent;}#dbb873669e093 .label text,#dbb873669e093 span{fill:var(--d-text);color:var(--d-text);}#dbb873669e093 .node rect,#dbb873669e093 .node circle,#dbb873669e093 .node ellipse,#dbb873669e093 .node polygon,#dbb873669e093 .node path{fill:var(--d-fill);stroke:var(--d-border);stroke-width:1px;}#dbb873669e093 .rough-node .label text,#dbb873669e093 .node .label text,#dbb873669e093 .image-shape .label,#dbb873669e093 .icon-shape .label{text-anchor:middle;}#dbb873669e093 .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#dbb873669e093 .rough-node .label,#dbb873669e093 .node .label,#dbb873669e093 .image-shape .label,#dbb873669e093 .icon-shape .label{text-align:center;}#dbb873669e093 .node.clickable{cursor:pointer;}#dbb873669e093 .root .anchor path{fill:var(--d-line)!important;stroke-width:0;stroke:var(--d-line);}#dbb873669e093 .arrowheadPath{fill:#0b0b0b;}#dbb873669e093 .edgePaths .path{stroke:var(--d-line);stroke-width:1px;}#dbb873669e093 .flowchart-link{stroke:var(--d-line);fill:none;}#dbb873669e093 .edgeLabel{background-color:var(--d-fill-3);text-align:center;}#dbb873669e093 .edgeLabel p{background-color:var(--d-fill-3);}#dbb873669e093 .edgeLabel rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dbb873669e093 .labelBkg{background-color:rgba(241, 242, 243, 0.5);}#dbb873669e093 .cluster rect{fill:var(--d-fill-3);stroke:var(--d-border);stroke-width:1px;}#dbb873669e093 .cluster text{fill:var(--d-text);}#dbb873669e093 .cluster span{color:var(--d-text);}#dbb873669e093 .node .collapsed-indicator{fill:var(--d-border);stroke:none;opacity:0.6;}#dbb873669e093 .node .collapsed-separator{stroke:var(--d-border);stroke-width:0.75px;}#dbb873669e093 div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:Inter Variable;font-size:12px;background:var(--d-fill-3);border:1px solid hsl(210, 0%, 84.9019607843%);border-radius:2px;pointer-events:none;z-index:100;}#dbb873669e093 .flowchartTitleText{text-anchor:middle;font-size:18px;fill:var(--d-text);}#dbb873669e093 rect.text{fill:none;stroke-width:0;}#dbb873669e093 .icon-shape,#dbb873669e093 .image-shape{background-color:var(--d-fill-3);text-align:center;}#dbb873669e093 .icon-shape p,#dbb873669e093 .image-shape p{background-color:var(--d-fill-3);padding:2px;}#dbb873669e093 .icon-shape .label rect,#dbb873669e093 .image-shape .label rect{opacity:0.5;background-color:var(--d-fill-3);fill:var(--d-fill-3);}#dbb873669e093 .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#dbb873669e093 .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#dbb873669e093 .node .neo-node{stroke:var(--d-border);}#dbb873669e093 [data-look="neo"].node rect,#dbb873669e093 [data-look="neo"].cluster rect,#dbb873669e093 [data-look="neo"].node polygon{stroke:url(#dbb873669e093-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbb873669e093 [data-look="neo"].swimlane.cluster rect{filter:none;}#dbb873669e093 [data-look="neo"].node path{stroke:url(#dbb873669e093-gradient);stroke-width:1px;}#dbb873669e093 [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbb873669e093 [data-look="neo"].node .neo-line path{stroke:var(--d-border);filter:none;}#dbb873669e093 [data-look="neo"].node circle{stroke:url(#dbb873669e093-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbb873669e093 [data-look="neo"].node circle .state-start{fill:#000000;}#dbb873669e093 [data-look="neo"].icon-shape .icon{fill:url(#dbb873669e093-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbb873669e093 [data-look="neo"].icon-shape .icon-neo path{stroke:url(#dbb873669e093-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#dbb873669e093 :root{--mermaid-font-family:"trebuchet ms",verdana,arial,sans-serif;}#dbb873669e093 .a&gt;*{fill:color-mix(in srgb, #2563eb 24%, var(--d-fill-3))!important;stroke:rgb(29, 78, 216)!important;}#dbb873669e093 .a span{fill:color-mix(in srgb, #2563eb 24%, var(--d-fill-3))!important;stroke:rgb(29, 78, 216)!important;}#dbb873669e093 .b&gt;*{fill:color-mix(in srgb, #16a34a 24%, var(--d-fill-3))!important;stroke:rgb(22, 163, 74)!important;}#dbb873669e093 .b span{fill:color-mix(in srgb, #16a34a 24%, var(--d-fill-3))!important;stroke:rgb(22, 163, 74)!important;}</style><g><marker id="dbb873669e093_flowchart-v2-pointEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dbb873669e093_flowchart-v2-pointStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="4.5" refY="5" markerUnits="userSpaceOnUse" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 5 L 10 10 L 10 0 z" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></path></marker><marker id="dbb873669e093_flowchart-v2-pointEnd-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="11.5" refY="7" markerUnits="userSpaceOnUse" markerWidth="10.5" markerHeight="14" orient="auto"><path d="M 0 0 L 11.5 7 L 0 14 z" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></path></marker><marker id="dbb873669e093_flowchart-v2-pointStart-margin" class="marker flowchart-v2" viewBox="0 0 11.5 14" refX="1" refY="7" markerUnits="userSpaceOnUse" markerWidth="11.5" markerHeight="14" orient="auto"><polygon points="0,7 11.5,14 11.5,0" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></polygon></marker><marker id="dbb873669e093_flowchart-v2-circleEnd" class="marker flowchart-v2" viewBox="0 0 10 10" refX="11" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbb873669e093_flowchart-v2-circleStart" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-1" refY="5" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 1; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbb873669e093_flowchart-v2-circleEnd-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refY="5" refX="12.25" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbb873669e093_flowchart-v2-circleStart-margin" class="marker flowchart-v2" viewBox="0 0 10 10" refX="-2" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto"><circle cx="5" cy="5" r="5" class="arrowMarkerPath" style="stroke-width: 0; stroke-dasharray: 1, 0;"></circle></marker><marker id="dbb873669e093_flowchart-v2-crossEnd" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="12" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dbb873669e093_flowchart-v2-crossStart" class="marker cross flowchart-v2" viewBox="0 0 11 11" refX="-1" refY="5.2" markerUnits="userSpaceOnUse" markerWidth="11" markerHeight="11" orient="auto"><path d="M 1,1 l 9,9 M 10,1 l -9,9" class="arrowMarkerPath" style="stroke-width: 2; stroke-dasharray: 1, 0;"></path></marker><marker id="dbb873669e093_flowchart-v2-crossEnd-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="17.7" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5;"></path></marker><marker id="dbb873669e093_flowchart-v2-crossStart-margin" class="marker cross flowchart-v2" viewBox="0 0 15 15" refX="-3.5" refY="7.5" markerUnits="userSpaceOnUse" markerWidth="12" markerHeight="12" orient="auto"><path d="M 1,1 L 14,14 M 1,14 L 14,1" class="arrowMarkerPath" style="stroke-width: 2.5; stroke-dasharray: 1, 0;"></path></marker><g class="root"><g class="clusters"></g><g class="edgePaths"></g><g class="edgeLabels"></g><g class="nodes"><g class="root" transform="translate(0, 0)"><g class="clusters"><g class="cluster" id="dbb873669e093-O" data-look="classic"><rect style="" x="8" y="8" width="458.921875" height="121"></rect><g class="cluster-label" transform="translate(203.2578125, 8)"><foreignObject width="68.40625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5;"><span class="nodeLabel"><p>Car object</p></span></div></foreignObject></g></g></g><g class="edgePaths"><path d="M195.641,68.5L206.723,68.5C217.805,68.5,239.969,68.5,261.466,68.5C282.964,68.5,303.794,68.5,314.21,68.5L324.625,68.5" id="dbb873669e093-L_E_M_0" class="edge-thickness-normal edge-pattern-solid edge-thickness-normal edge-pattern-solid flowchart-link" style=";" data-edge="true" data-et="edge" data-id="L_E_M_0" data-points="W3sieCI6MTk1LjY0MDYyNSwieSI6NjguNX0seyJ4IjoyNjIuMTMyODEyNSwieSI6NjguNX0seyJ4IjozMjguNjI1LCJ5Ijo2OC41fV0=" data-look="classic" marker-end="url(#dbb873669e093_flowchart-v2-pointEnd)"></path></g><g class="edgeLabels"><g class="edgeLabel" transform="translate(262.1328125, 68.5)"><g class="label" data-id="L_E_M_0" transform="translate(-28.9921875, -10.5)"><foreignObject width="57.984375" height="21"><div xmlns="http://www.w3.org/1999/xhtml" class="labelBkg" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="edgeLabel"><p>can read</p></span></div></foreignObject></g></g></g><g class="nodes"><g class="node default" id="dbb873669e093-flowchart-M-0" data-look="classic" transform="translate(379.0234375, 68.5)"><rect class="basic label-container" style="" x="-50.3984375" y="-25.5" width="100.796875" height="51"></rect><g class="label" style="" transform="translate(-20.3984375, -10.5)"><rect></rect><foreignObject width="40.796875" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>model</p></span></div></foreignObject></g></g><g class="node default a" id="dbb873669e093-flowchart-E-1" data-look="classic" transform="translate(120.5703125, 68.5)"><rect class="basic label-container" style="fill:color-mix(in srgb, #2563eb 24%, var(--d-fill-3)) !important;stroke:#1d4ed8 !important" x="-75.0703125" y="-25.5" width="150.140625" height="51"></rect><g class="label" style="" transform="translate(-45.0703125, -10.5)"><rect></rect><foreignObject width="90.140625" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Engine object</p></span></div></foreignObject></g></g></g></g><g class="node default b" id="dbb873669e093-flowchart-S-4" data-look="classic" transform="translate(639.078125, 68.5)"><rect class="basic label-container" style="fill:color-mix(in srgb, #16a34a 24%, var(--d-fill-3)) !important;stroke:#16a34a !important" x="-122.15625" y="-25.5" width="244.3125" height="51"></rect><g class="label" style="" transform="translate(-92.15625, -10.5)"><rect></rect><foreignObject width="184.3125" height="21"><div xmlns="http://www.w3.org/1999/xhtml" style="display: table-cell; white-space: nowrap; line-height: 1.5; max-width: 200px; text-align: center;"><span class="nodeLabel"><p>Manual object: independent</p></span></div></foreignObject></g></g></g></g></g><defs><filter id="dbb873669e093-drop-shadow" height="130%" width="130%"><feDropShadow dx="4" dy="4" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><defs><filter id="dbb873669e093-drop-shadow-small" height="150%" width="150%"><feDropShadow dx="2" dy="2" stdDeviation="0" flood-opacity="0.06" flood-color="#000000"></feDropShadow></filter></defs><linearGradient id="dbb873669e093-gradient" gradientUnits="objectBoundingBox" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="var(--d-border)" stop-opacity="1"></stop><stop offset="100%" stop-color="hsl(210, 0%, 72.3529411765%)" stop-opacity="1"></stop></linearGradient></svg></div>

> **Added: the hidden reference can leak memory:** An inner object can keep its outer object alive. If the nested class does not use the outer object, make it `static`.

**Say:** "A static nested class is independent of the outer object. An inner class belongs to an outer instance and can use its private members. I prefer static nested classes unless I need that access."

**Real-life example:** the heart works only inside a body (inner class). The user manual is sold with the car but can be read without it (static nested).

## 11.2 Anonymous inner classes

:::tip[In simple words]
You need a small change in behaviour once, so you write it on the spot without naming a class.
:::

:::note[Technical definition]
An **anonymous class** declares and instantiates, in one expression, a subclass of a class or an implementation of an interface. It can use effectively final local variables, and it cannot have a constructor.
:::

```java
abstract class Greeting { abstract void say(); }

class AnonymousDemo {
    public static void main(String[] args) {
        Greeting g = new Greeting() {            // not an object of the abstract class
            @Override void say() { System.out.println("Hello from a class with no name"); }
        };
        g.say();
        System.out.println(g.getClass().getName());
    }
}
```

```text
Hello from a class with no name
AnonymousDemo$1
```

The name `AnonymousDemo$1` shows that the compiler really created a separate class.

| Needed once | Written as |
|---|---|
| Implementation of an interface | `new Runnable() { public void run() { } }` |
| Body for an abstract class | `new Greeting() { void say() { } }` |
| Small change to a normal class | `new ArrayList<>() { public boolean add(...) { } }` |
| Interface with **one** abstract method | a lambda is shorter |

**Say:** "An anonymous class gives a one-time implementation of an interface or abstract class. For functional interfaces a lambda is shorter, but I still need an anonymous class when there is more than one method or some state."

**Real-life example:** hiring someone for one evening's party without giving them a staff ID.

## 11.3 What an enum is

:::tip[In simple words]
A type with a fixed list of values, such as the days of the week. Nobody can invent an eighth day.
:::

:::note[Technical definition]
An **enum** is a special class whose instances are a fixed set of named constants. Each constant is implicitly `public static final`. Every enum extends `java.lang.Enum`, so it cannot extend another class, but it **can** implement interfaces.
:::

```java
enum Week { MONDAY, TUESDAY, SUNDAY }

class EnumDemo {
    public static void main(String[] args) {
        Week day = Week.SUNDAY;
        System.out.println(day + " " + day.ordinal());
        System.out.println(Week.valueOf("MONDAY") == Week.MONDAY);
        for (Week w : Week.values()) System.out.print(w + " ");
        System.out.println();

        String plan = switch (day) {
            case SUNDAY -> "rest";
            case MONDAY, TUESDAY -> "work";
        };                                   // no default: all cases are covered
        System.out.println(plan);
    }
}
```

```text
SUNDAY 2
true
MONDAY TUESDAY SUNDAY 
rest
```

| Method | Gives |
|---|---|
| `values()` | array of all constants, in order |
| `valueOf("X")` | the constant, or `IllegalArgumentException` |
| `ordinal()` | position, from 0 |
| `name()` | exact name |

### In an `if`, compare with `==`. In a classic `switch`, write only the constant's name

```java
enum Status { RUNNING, FAILED, SUCCESS }

class EnumChoice {
    static String message(Status s) {
        switch (s) {
            case RUNNING: return "please wait";   // not Status.RUNNING
            case FAILED:  return "try again";
            default:      return "done";
        }
    }
    public static void main(String[] args) {
        Status s = Status.FAILED;
        if (s == Status.FAILED) System.out.println("something failed");
        System.out.println(message(s));
        System.out.println(s.getClass().getSuperclass().getName());
    }
}
```

```text
something failed
try again
java.lang.Enum
```

A `switch` on a `null` enum throws a NullPointerException; `==` does not.

:::note[From the lectures]{icon="open-book"}
**Kunal's notes** show what the compiler makes of it: `public static final Color Red = new Color();` for each constant. That is why comparing with `==` is safe: there is only one object for each.
:::

> **Correction: values() and ordinal():** The notes place `values()`, `ordinal()` and `valueOf()` in `java.lang.Enum`. `ordinal()` is there. `values()` and the one-argument `valueOf(String)` are **generated by the compiler** in each enum. Also, do not store `ordinal()` in a database: inserting a new constant changes the numbers.

**Say:** "An enum is a type-safe set of constants. Unlike int constants, the compiler rejects invalid values, and an enum can have fields, methods and interfaces."

**Real-life example:** a traffic light has red, yellow and green. Nobody can set it to purple.

## 11.4 Enums with data and behaviour

:::tip[In simple words]
Each constant can carry its own information and even its own way of doing things.
:::

:::note[Technical definition]
An enum may have fields, methods and a constructor. The constructor is implicitly **private** and runs once per constant when the enum is initialised. It may also declare **abstract methods**, which each constant implements.
:::

```java
enum Operation {
    ADD("+") { int apply(int a, int b) { return a + b; } },
    MUL("*") { int apply(int a, int b) { return a * b; } };

    private final String sign;
    Operation(String sign) { this.sign = sign; }
    abstract int apply(int a, int b);

    public static void main(String[] args) {
        for (Operation op : values())
            System.out.println("4 " + op.sign + " 5 = " + op.apply(4, 5));
    }
}
```

```text
4 + 5 = 9
4 * 5 = 20
```

### An enum as a class, with two constructors and a private field

```java
enum Laptop {
    AIR(900), PRO(2000), BASIC;                // BASIC uses the other constructor

    private int price;
    Laptop() { this(500); }
    Laptop(int price) { this.price = price; }
    int getPrice() { return price; }

    public static void main(String[] args) {
        for (Laptop l : values()) System.out.println(l + " : " + l.getPrice());
    }
}
```

```text
AIR : 900
PRO : 2000
BASIC : 500
```

:::note[From the lectures]{icon="open-book"}
**Kunal's** `Week` enum prints "Constructor called for ..." for **every** constant, even if you use only Monday, because all of them are created together. The constructor cannot be public: that would allow new constants from outside.
:::

> **Correction: abstract methods are allowed:** Kunal's notes say that an enum can contain concrete methods only. The `Operation` program above compiles and runs: an enum **can** declare an abstract method, if every constant provides a body.

> **Added: EnumMap and EnumSet:** When the keys are enum constants, use `EnumMap` instead of `HashMap`, and `EnumSet` instead of `HashSet`. They keep the order of declaration and are faster, because they work with the position of each constant. Keep fields `final` in real code: every user of the constant shares the same object.

**Say:** "Enum constants are objects, so they can hold data and implement methods. I use this to replace a switch, for example order statuses that know which status may follow. An enum is also the simplest thread-safe singleton."

**Real-life example:** coin types: each has its own value and size, and the mint decides which types exist.

## 11.5 What an annotation is

:::tip[In simple words]
A sticky note on code. It does not do anything itself, but someone reads it: the compiler, a tool or a framework.
:::

:::note[Technical definition]
An **annotation** is metadata attached to program elements. Its **retention** decides how long it is kept: `SOURCE`, `CLASS` or `RUNTIME`. Its **target** decides where it may be written. Only `RUNTIME` annotations can be read by reflection.
:::

| Annotation | Read by | Meaning |
|---|---|---|
| `@Override` | compiler | must override something |
| `@Deprecated` | compiler | avoid using this |
| `@SuppressWarnings` | compiler | hide this warning |
| `@FunctionalInterface` | compiler | exactly one abstract method |
| `@Test`, `@Autowired` | JUnit, Spring | framework behaviour |

```java
import java.lang.annotation.*;

@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.METHOD)
@interface Info { String author(); int version() default 1; }

class AnnotationDemo {
    @Info(author = "Asha")
    public void work() { }

    public static void main(String[] args) throws Exception {
        Info info = AnnotationDemo.class.getMethod("work").getAnnotation(Info.class);
        System.out.println(info.author() + " v" + info.version());
    }
}
```

```text
Asha v1
```

| Kind by content | Example |
|---|---|
| Marker: no element | `@Override` |
| Single value | `@SuppressWarnings("unchecked")` |
| Several elements | `@Info(author = "Asha", version = 2)` |

Without `@Retention` the default is `CLASS`: the annotation is in the file, but reflection cannot see it at run time. That is a common reason why a custom annotation "does not work".

**Say:** "Annotations are metadata. Some are used by the compiler, like Override, and some at run time by frameworks through reflection, like Spring's Autowired. An annotation has no effect unless something processes it."

**Real-life example:** the label "keep refrigerated". The label cools nothing; the shopkeeper who reads it does.

## 11.6 Functional interfaces and lambda expressions

:::tip[In simple words]
If an interface has only one job, you can write just the job and leave out the ceremony.
:::

:::note[Technical definition]
A **lambda expression** `(parameters) -> body` is a compact implementation of a **functional interface**, that is, one with a single abstract method. It lets behaviour be passed as a value. Captured local variables must be **effectively final**.
:::

```java
@FunctionalInterface
interface Operation { int apply(int a, int b); }

class LambdaDemo {
    static int operate(int a, int b, Operation op) { return op.apply(a, b); }

    public static void main(String[] args) {
        Operation old = new Operation() {            // before Java 8
            @Override public int apply(int a, int b) { return a + b; }
        };
        Operation sum  = (a, b) -> a + b;            // one expression: no return
        Operation prod = (a, b) -> { return a * b; };
        System.out.println(operate(5, 3, old));
        System.out.println(operate(5, 3, sum));
        System.out.println(operate(5, 3, prod));
        System.out.println(operate(5, 3, (a, b) -> a - b));
    }
}
```

```text
8
8
15
2
```

| Built-in interface | Method | Use |
|---|---|---|
| `Consumer<T>` | `void accept(T)` | do something with a value |
| `Supplier<T>` | `T get()` | produce a value |
| `Function<T,R>` | `R apply(T)` | transform |
| `Predicate<T>` | `boolean test(T)` | check |
| `Comparator<T>` | `int compare(T,T)` | order |
| `Runnable` | `void run()` | a task |

| Shape | Written as |
|---|---|
| No parameter | `() -> System.out.println("hi")` |
| One parameter | `x -> x * x` |
| Two parameters | `(a, b) -> a + b` |
| With types | `(int a, int b) -> a + b` |
| Several lines | `(a, b) -> { int s = a + b; return s; }` |

One expression needs no `return`. As soon as you write braces, a value must be returned with `return`:

```java
class ReturnRule {
    interface Adder { int add(int a, int b); }
    public static void main(String[] args) {
        Adder ok = (a, b) -> a + b;
        Adder wrong = (a, b) -> { a + b; };   // COMPILE ERROR: not a statement
    }
}
```

:::note[From the lectures]{icon="open-book"}
**Kunal** builds this calculator: `sum`, `prod` and `sub` are stored in variables and passed to `operate`. He looks up `Consumer` in the documentation: it takes one value and returns nothing, which is what `forEach` needs.
:::

> **Added: a lambda is not just a short anonymous class:** In an anonymous class `this` means the anonymous object. In a lambda it means the surrounding object, because a lambda has no object of its own to name. And a lambda works only for interfaces with one abstract method, never for an abstract class.

**Say:** "A lambda is a short implementation of a functional interface. It makes passing behaviour easy, for example a comparator to sort. It can read local variables only if they are effectively final."

**Real-life example:** instead of hiring a full-time employee for one task, you leave a note: "water the plants".

## 11.7 Method references and streams

:::tip[In simple words]
If a method that already exists does the job, point to it instead of writing a lambda.
:::

:::note[Technical definition]
A **method reference** `Type::method` is shorthand for a lambda that only calls that method. A **stream** is a pipeline of operations over data: a source, lazy intermediate steps, and one terminal step.
:::

```java
import java.util.List;

class StreamDemo {
    public static void main(String[] args) {
        List<String> names = List.of("ravi", "asha", "kunal", "al");
        names.stream()
             .filter(n -> n.length() > 2)        // keep some
             .map(String::toUpperCase)           // change each
             .sorted()
             .forEach(System.out::println);      // terminal step starts the work
    }
}
```

```text
ASHA
KUNAL
RAVI
```

| Kind | Example | Same as |
|---|---|---|
| Static | `Integer::parseInt` | `s -> Integer.parseInt(s)` |
| Of a given object | `System.out::println` | `x -> System.out.println(x)` |
| Of the parameter | `String::toUpperCase` | `s -> s.toUpperCase()` |
| Constructor | `ArrayList::new` | `() -> new ArrayList<>()` |

:::caution[Good to know]{icon="add-document"}
Streams are not part of these playlists. They are here because interviewers often move from lambdas to streams.
:::

**Say:** "A method reference is a shorter lambda. Streams let me describe a pipeline of filter, map and collect. Intermediate operations are lazy, and nothing runs until the terminal operation."

**Real-life example:** a factory belt: remove bad fruit, wash, pack. The belt starts only when someone orders the boxes.

## 11.8 Quick revision

| Term | One line |
|---|---|
| Inner class | needs an outer object: `outer.new Inner()` |
| Static nested | independent |
| Anonymous class | declared and created at once |
| Enum | fixed set of objects |
| Annotation | metadata, read by someone else |
| Lambda | short functional-interface implementation |
| Method reference | `Type::method` |

## 11.9 Test yourself

1. How do you create a member inner class object?
2. How many times does an enum constructor run for three constants?
3. Which annotation checks for exactly one abstract method?
4. Rewrite `x -> System.out.println(x)` as a method reference.
5. Can you change a local variable inside a lambda?

**Answers:** 1. `outer.new Inner()`. 2. Three. 3. `@FunctionalInterface`. 4. `System.out::println`. 5. No.

*Sources: Kunal 6, 7 · Telusko 41, 42, 43, 47-53*

<p class="mark-read" data-pagefind-ignore><button type="button" data-mark-read hidden>Mark this chapter as read</button></p>

<div class="credits" data-pagefind-ignore>

**Sources:** my own summary, based on [OOP in Java (Hindi)](https://www.youtube.com/playlist?list=PLqleLpAMfxGCbdaJ6SoExDfHrTfRDeWeG) by Learn Coding, [Object Oriented Programming](https://www.youtube.com/playlist?list=PL9gnSGHSqcno1G3XjUbwzXHL8_EttOuKk) by Kunal Kushwaha, and [Java tutorial](https://www.youtube.com/playlist?list=PLsyeobzWxl7oa1WO9n4cP3OY9nOtUcZIg) by Telusko, with corrections and additions.

</div>
