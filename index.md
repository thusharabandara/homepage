---
layout: default
---
<h1 class="name"><b>{{ site.first_name }}</b> {{ site.last_name }}</h1>
<p class="tagline"><a href="{{ '/projects/' | relative_url }}">Audio-visual fusion</a>, <a href="{{ '/projects/' | relative_url }}">multi-object tracking</a>, <a href="{{ '/projects/' | relative_url }}">intelligent vehicles</a>, <a href="{{ '/teaching/' | relative_url }}">teaching</a>.</p>

{% capture photo %}/assets/img/{{ site.data.profile.photo }}{% endcapture %}{% include image.html src=photo alt=site.data.profile.photo_alt class="portrait" %}

I help intelligent vehicles hear what they cannot see.

In dense urban traffic, cameras lose sight of road users hidden behind other vehicles or buildings. As a **PhD candidate** at [RMIT University](https://www.rmit.edu.au/), I combine sound from an on-board microphone array with vision so that a vehicle can

- [keep track of road users through occlusion]({{ '/projects/occlusion-tracking/' | relative_url }}),
- [separate vehicles that sound like one]({{ '/projects/merged-sources/' | relative_url }}), and
- [use echoes from buildings as evidence]({{ '/projects/reverberation/' | relative_url }}).

**Currently**, I am finalising my thesis, *Multi-Modal Information Fusion for Situational Awareness in Dynamic Environments*, supervised by Dr Amirali K. Gostar, Dr Ehsan Asadi and Prof. Reza Hoseinnezhad.

I also **teach** mechatronic design at RMIT. Before moving to Australia, I taught computer science and computer engineering at the [University of Peradeniya](https://www.pdn.ac.lk/), Sri Lanka. See my [teaching experience]({{ '/teaching/' | relative_url }}).

Outside the lab, I am the founder and developer of [Practoria](https://practoria.com.au), a web platform for accounting practices.
