---
title: "Kubernetes handbook"
description: "Kubernetes handbook: Pods, Deployments, Services, storage, Ingress, Helm and scaling."
sidebar: {"label":"Overview","order":0}
head: [{"tag":"style","content":"html:root{--hue:60}"}]
---

<nav class="doc-tabs" aria-label="Kubernetes documents" data-pagefind-ignore><a href="/kubernetes/handbook/" aria-current="true">Handbook</a><a href="/kubernetes/interview/">Interview</a><a href="/kubernetes/visual/">Visual guide</a><a href="/kubernetes/cheatsheet/">Cheat sheet</a></nav>

<p class="doc-meta" data-pagefind-ignore><span>Checked December 2026</span><span>Kubernetes 1.37 and Helm 4</span><a href="https://github.com/Manthan-Kansagara/the-dev-notebook/raw/pdfs/Kubernetes_Learning_Handbook.pdf">Handbook PDF</a></p>

From containers and Pods to Services, storage, Ingress, Helm and running a backend in production. Every topic has a simple explanation, the technical definition, diagrams, YAML and commands.

:::note[Sources]{icon="open-book"}
My own summary of two videos: [Kubernetes Tutorial for Beginners](https://youtu.be/X48VuDVv0do) (TechWorld with Nana, 2020) and [Kubernetes Crash Course](https://youtu.be/XuSQU5Grv1g) (KodeKloud, 2023).
:::

:::caution[Good to know]{icon="add-document"}
Boxes marked like this are not from the videos: corrections, newer practice and extra knowledge. Facts were checked in December 2026 (latest release then: Kubernetes **1.38**). The demo projects were run on a local **kind** cluster with Kubernetes **1.37.0**, Helm 4.3.3, Traefik 3.8 and Gateway API 1.7.1. Short snippets were not all run.
:::

## Chapters

<ol class="chapters">
<li><a href="/kubernetes/handbook/why-kubernetes/" data-chapter><span>1</span>Why Kubernetes</a></li>
<li><a href="/kubernetes/handbook/architecture/" data-chapter><span>2</span>Architecture</a></li>
<li><a href="/kubernetes/handbook/a-local-cluster-and-kubectl/" data-chapter><span>3</span>A local cluster and kubectl</a></li>
<li><a href="/kubernetes/handbook/kubectl-commands/" data-chapter><span>4</span>kubectl commands</a></li>
<li><a href="/kubernetes/handbook/yaml-configuration/" data-chapter><span>5</span>YAML configuration</a></li>
<li><a href="/kubernetes/handbook/pods/" data-chapter><span>6</span>Pods</a></li>
<li><a href="/kubernetes/handbook/replicasets-and-deployments/" data-chapter><span>7</span>ReplicaSets and Deployments</a></li>
<li><a href="/kubernetes/handbook/services/" data-chapter><span>8</span>Services</a></li>
<li><a href="/kubernetes/handbook/configmaps-and-secrets/" data-chapter><span>9</span>ConfigMaps and Secrets</a></li>
<li><a href="/kubernetes/handbook/demo-project-mongodb-and-mongo-express/" data-chapter><span>10</span>Demo project: MongoDB and mongo-express</a></li>
<li><a href="/kubernetes/handbook/demo-project-the-voting-app/" data-chapter><span>11</span>Demo project: the voting app</a></li>
<li><a href="/kubernetes/handbook/namespaces/" data-chapter><span>12</span>Namespaces</a></li>
<li><a href="/kubernetes/handbook/ingress-and-gateway-api/" data-chapter><span>13</span>Ingress and Gateway API</a></li>
<li><a href="/kubernetes/handbook/helm/" data-chapter><span>14</span>Helm</a></li>
<li><a href="/kubernetes/handbook/storage/" data-chapter><span>15</span>Storage</a></li>
<li><a href="/kubernetes/handbook/statefulset/" data-chapter><span>16</span>StatefulSet</a></li>
<li><a href="/kubernetes/handbook/health-resources-and-scaling/" data-chapter><span>17</span>Health, resources and scaling</a></li>
<li><a href="/kubernetes/handbook/security-basics/" data-chapter><span>18</span>Security basics</a></li>
<li><a href="/kubernetes/handbook/other-workload-types/" data-chapter><span>19</span>Other workload types</a></li>
<li><a href="/kubernetes/handbook/troubleshooting/" data-chapter><span>20</span>Troubleshooting</a></li>
<li><a href="/kubernetes/handbook/a-backend-on-kubernetes/" data-chapter><span>21</span>A backend on Kubernetes</a></li>
<li><a href="/kubernetes/handbook/summary/" data-chapter><span>22</span>Summary</a></li>
<li><a href="/kubernetes/handbook/sources-and-links/" data-chapter><span>23</span>Sources and links</a></li>
</ol>
