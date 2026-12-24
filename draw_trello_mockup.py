from PIL import Image, ImageDraw, ImageFont

WIDTH, HEIGHT = 2200, 1400
FONT_REGULAR = r"C:\Windows\Fonts\segoeui.ttf"
FONT_SEMIBOLD = r"C:\Windows\Fonts\seguisb.ttf"
FONT_BOLD = r"C:\Windows\Fonts\segoeuib.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


F = {
    "nav": font(FONT_SEMIBOLD, 25),
    "search": font(FONT_REGULAR, 20),
    "board": font(FONT_BOLD, 38),
    "subtitle": font(FONT_REGULAR, 19),
    "tab": font(FONT_SEMIBOLD, 18),
    "list": font(FONT_BOLD, 24),
    "count": font(FONT_BOLD, 17),
    "card": font(FONT_SEMIBOLD, 21),
    "card_small": font(FONT_SEMIBOLD, 18),
    "label": font(FONT_BOLD, 14),
    "meta": font(FONT_REGULAR, 16),
    "meta_bold": font(FONT_SEMIBOLD, 16),
    "avatar": font(FONT_BOLD, 16),
    "footer": font(FONT_REGULAR, 17),
}

MEMBERS = {
    "JN": {"name": "Janayna", "color": "#6554C0"},
    "FS": {"name": "F. Silva", "color": "#0C66E4"},
    "MR": {"name": "Mara", "color": "#C9372C"},
    "AC": {"name": "Augusto", "color": "#216E4E"},
}

SPRINTS = [
    {
        "title": "Sprint 1 · Base segura",
        "range": "13–25 OUT",
        "accent": "#0C66E4",
        "cards": [
            ("API-01", "Autenticação JWT e sessão /me", "MR", "18 out", 8, 11, "API"),
            ("API-02", "Proprietário e Meus anúncios", "FS", "23 out", 8, 11, "API"),
            ("UI-01", "Cliente HTTP, Bearer e timeout", "MR", "18 out", 10, 13, "UI"),
            ("UI-02", "Cadastro, login e sessão real", "MR", "23 out", 8, 11, "UI"),
        ],
    },
    {
        "title": "Sprint 2 · Recursos do usuário",
        "range": "26 OUT–08 NOV",
        "accent": "#22A06B",
        "cards": [
            ("API-03", "Edição somente pelo proprietário", "FS", "31 out", 7, 10, "API"),
            ("API-04", "Exclusão lógica de anúncio", "AC", "02 nov", 7, 10, "API"),
            ("API-05", "Favoritos isolados por usuário", "MR", "05 nov", 7, 10, "API"),
            ("API-06", "Adicionar e remover favoritos", "JN", "07 nov", 7, 10, "API"),
            ("UI-03", "Página de favoritos por conta", "AC", "02 nov", 9, 12, "UI"),
            ("UI-04", "Tela Meus anúncios", "FS", "04 nov", 9, 12, "UI"),
            ("UI-05", "Formulário de edição", "FS", "06 nov", 10, 13, "UI"),
            ("UI-06", "Exclusão com confirmação", "AC", "08 nov", 8, 11, "UI"),
        ],
    },
    {
        "title": "Sprint 3 · Busca e indicadores",
        "range": "09–22 NOV",
        "accent": "#F5CD47",
        "cards": [
            ("API-07", "Estatísticas dinâmicas", "AC", "15 nov", 8, 11, "API"),
            ("API-08", "Filtros, ordenação e paginação", "JN", "21 nov", 10, 13, "API"),
            ("UI-07", "Estatísticas reais no Hero", "JN", "17 nov", 9, 12, "UI"),
            ("UI-08", "Filtros e páginas pelo servidor", "JN", "22 nov", 12, 15, "UI"),
        ],
    },
    {
        "title": "Sprint 4 · QA e deploy",
        "range": "23–30 NOV",
        "accent": "#E774BB",
        "cards": [
            ("API-QA", "34 testes, migração e OpenAPI", "AC", "27 nov", 9, 14, "QA"),
            ("UI-QA", "Build, auditoria e fluxo integrado", "JN", "28 nov", 7, 15, "QA"),
        ],
    },
]


def rounded(draw, box, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def centered_text(draw, box, text, used_font, fill):
    x1, y1, x2, y2 = box
    bbox = draw.textbbox((0, 0), text, font=used_font)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    draw.text(((x1 + x2 - tw) / 2, (y1 + y2 - th) / 2 - 2), text, font=used_font, fill=fill)


def wrap_lines(draw, text, used_font, max_width, max_lines=2):
    words = text.split()
    lines, current = [], ""
    for word in words:
        candidate = f"{current} {word}".strip()
        width = draw.textbbox((0, 0), candidate, font=used_font)[2]
        if width <= max_width or not current:
            current = candidate
        else:
            lines.append(current)
            current = word
            if len(lines) == max_lines - 1:
                break
    if current and len(lines) < max_lines:
        remaining_words = words[sum(len(line.split()) for line in lines):]
        current = " ".join(remaining_words)
        while draw.textbbox((0, 0), current, font=used_font)[2] > max_width and len(current) > 2:
            current = current[:-2].rstrip() + "…"
        lines.append(current)
    return lines[:max_lines]


def draw_avatar(draw, cx, cy, initials, radius=20, ring=False):
    member = MEMBERS[initials]
    if ring:
        draw.ellipse((cx-radius-3, cy-radius-3, cx+radius+3, cy+radius+3), fill="#FFFFFF")
    draw.ellipse((cx-radius, cy-radius, cx+radius, cy+radius), fill=member["color"])
    bbox = draw.textbbox((0, 0), initials, font=F["avatar"])
    draw.text((cx-(bbox[2]-bbox[0])/2, cy-(bbox[3]-bbox[1])/2-2), initials, font=F["avatar"], fill="#FFFFFF")


# Fundo em gradiente Trello azul/verde.
img = Image.new("RGB", (WIDTH, HEIGHT), "#0067A3")
pixels = img.load()
for y in range(HEIGHT):
    for x in range(WIDTH):
        tx = x / WIDTH
        ty = y / HEIGHT
        r = int(4 + 3 * tx + 2 * ty)
        g = int(91 + 54 * tx - 10 * ty)
        b = int(146 + 20 * (1 - tx) - 18 * ty)
        pixels[x, y] = (r, g, b)

draw = ImageDraw.Draw(img)

# Barra superior.
draw.rectangle((0, 0, WIDTH, 66), fill="#074A72")
rounded(draw, (20, 13, 59, 53), 8, "#0C66E4")
rounded(draw, (28, 21, 38, 45), 3, "#FFFFFF")
rounded(draw, (42, 21, 52, 45), 3, "#FFFFFF")
draw.text((70, 17), "Trello", font=F["nav"], fill="#FFFFFF")

for label, x in [("Espaços de trabalho", 190), ("Recentes", 420), ("Favoritos", 545)]:
    draw.text((x, 20), label, font=F["search"], fill="#D7E7F2")

rounded(draw, (730, 12, 1260, 54), 10, "#FFFFFF22", outline="#8DB3CA")
draw.ellipse((750, 25, 764, 39), outline="#D7E7F2", width=2)
draw.line((761, 37, 770, 46), fill="#D7E7F2", width=2)
draw.text((784, 20), "Pesquisar no quadro", font=F["search"], fill="#D7E7F2")

# Ícones e avatares do topo.
rounded(draw, (1880, 13, 1922, 53), 20, "#FFFFFF22")
centered_text(draw, (1880, 13, 1922, 53), "?", F["nav"], "#FFFFFF")
for idx, initials in enumerate(["JN", "FS", "MR", "AC"]):
    draw_avatar(draw, 1970 + idx * 48, 33, initials, radius=19, ring=True)

# Cabeçalho do quadro.
rounded(draw, (24, 83, WIDTH-24, 164), 16, "#083D5D88")
draw.text((52, 96), "Entrega 4 · ImóvelFácil", font=F["board"], fill="#FFFFFF")
draw.text((52, 139), "Planejamento técnico  •  13 out — 30 nov 2026  •  16 cartões obrigatórios + QA", font=F["subtitle"], fill="#D9EDF7")

# Abas.
for text, x, active in [("Quadro", 1110, True), ("Tabela", 1235, False), ("Calendário", 1350, False)]:
    fill = "#FFFFFF" if active else "#FFFFFF25"
    text_color = "#174B68" if active else "#FFFFFF"
    w = 108 if text != "Calendário" else 142
    rounded(draw, (x, 102, x+w, 146), 8, fill)
    centered_text(draw, (x, 102, x+w, 146), text, F["tab"], text_color)

rounded(draw, (1760, 101, 1940, 146), 8, "#FFFFFF25", outline="#A7CADC")
centered_text(draw, (1760, 101, 1940, 146), "Filtrar cartões", F["tab"], "#FFFFFF")
rounded(draw, (1956, 101, 2150, 146), 8, "#FFFFFF")
centered_text(draw, (1956, 101, 2150, 146), "Compartilhar", F["tab"], "#174B68")

# Colunas.
margin_x, gap, list_y, list_bottom = 35, 22, 184, 1360
list_w = (WIDTH - 2 * margin_x - 3 * gap) / 4
label_colors = {"API": "#0C66E4", "UI": "#6554C0", "QA": "#D97008"}
label_names = {"API": "API", "UI": "INTERFACE", "QA": "QUALIDADE"}

for col_idx, sprint in enumerate(SPRINTS):
    x1 = int(margin_x + col_idx * (list_w + gap))
    x2 = int(x1 + list_w)
    # Sombra e lista.
    rounded(draw, (x1+5, list_y+7, x2+5, list_bottom+7), 18, "#00334D55")
    rounded(draw, (x1, list_y, x2, list_bottom), 18, "#F1F2F4")
    draw.rectangle((x1, list_y, x2, list_y+7), fill=sprint["accent"])

    draw.text((x1+18, list_y+19), sprint["title"], font=F["list"], fill="#172B4D")
    # Count badge and date badge.
    count_text = str(len(sprint["cards"]))
    rounded(draw, (x2-48, list_y+16, x2-17, list_y+47), 15, "#DFE1E6")
    centered_text(draw, (x2-48, list_y+16, x2-17, list_y+47), count_text, F["count"], "#44546F")
    rounded(draw, (x1+18, list_y+56, x1+165, list_y+87), 14, "#E9F2FF")
    centered_text(draw, (x1+18, list_y+56, x1+165, list_y+87), sprint["range"], F["label"], "#0C66E4")
    draw.text((x2-152, list_y+62), "•••", font=F["nav"], fill="#626F86")

    cards = sprint["cards"]
    cards_top = list_y + 101
    cards_bottom = list_bottom - 58
    card_gap = 10
    max_card_h = 178 if len(cards) <= 4 else 126
    calculated = int((cards_bottom - cards_top - card_gap * (len(cards)-1)) / len(cards))
    card_h = min(max_card_h, calculated)

    for card_idx, card in enumerate(cards):
        code, title, owner, due, done, total, category = card
        cy1 = cards_top + card_idx * (card_h + card_gap)
        cy2 = cy1 + card_h
        cx1, cx2 = x1 + 14, x2 - 14
        # Card shadow.
        rounded(draw, (cx1+2, cy1+4, cx2+2, cy2+4), 11, "#091E4222")
        rounded(draw, (cx1, cy1, cx2, cy2), 11, "#FFFFFF", outline="#D5D9E2")

        # Labels.
        color = label_colors[category]
        tag_w = 92 if category != "UI" else 118
        rounded(draw, (cx1+14, cy1+12, cx1+14+tag_w, cy1+34), 6, color)
        centered_text(draw, (cx1+14, cy1+12, cx1+14+tag_w, cy1+34), label_names[category], F["label"], "#FFFFFF")
        rounded(draw, (cx1+22+tag_w, cy1+12, cx1+151+tag_w, cy1+34), 6, "#D7F5E5")
        centered_text(draw, (cx1+22+tag_w, cy1+12, cx1+151+tag_w, cy1+34), "IMPLEMENTADO", F["label"], "#216E4E")

        compact = card_h < 145
        title_font = F["card_small"] if compact else F["card"]
        title_y = cy1 + 42
        prefix = f"{code}  ·  "
        lines = wrap_lines(draw, prefix + title, title_font, cx2-cx1-28, max_lines=1 if compact else 2)
        for line_idx, line in enumerate(lines):
            draw.text((cx1+14, title_y + line_idx * (24 if compact else 28)), line, font=title_font, fill="#172B4D")

        # Metadados inferiores.
        meta_y = cy2 - 35
        draw_avatar(draw, cx1+30, meta_y+13, owner, radius=17)
        draw.text((cx1+54, meta_y+3), MEMBERS[owner]["name"], font=F["meta"], fill="#44546F")
        due_x = cx2 - 178
        rounded(draw, (due_x, meta_y-1, due_x+88, meta_y+28), 8, "#FFF7D6")
        centered_text(draw, (due_x, meta_y-1, due_x+88, meta_y+28), due, F["label"], "#7F5F01")
        rounded(draw, (cx2-82, meta_y-1, cx2-12, meta_y+28), 8, "#E9F2FF")
        centered_text(draw, (cx2-82, meta_y-1, cx2-12, meta_y+28), f"✓ {done}/{total}", F["label"], "#0C66E4")

    draw.text((x1+20, list_bottom-39), "+  Adicionar um cartão", font=F["footer"], fill="#44546F")
    rounded(draw, (x2-52, list_bottom-45, x2-15, list_bottom-12), 8, "#DFE1E6")
    centered_text(draw, (x2-52, list_bottom-45, x2-15, list_bottom-12), "▣", F["footer"], "#44546F")

# Indicador discreto de versão visual.
draw.text((WIDTH-330, HEIGHT-28), "MOCKUP VISUAL · ENTREGA 4", font=F["label"], fill="#D6ECF7")

output = "TRELLO_ENTREGA_4_MOCKUP.png"
img.save(output, format="PNG", optimize=True)
print(output)
