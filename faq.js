// "FAQ & privacy": a self-contained bottom sheet (own texts and styles) opened from both pages: openFaq().
import { openReport } from './report.js';

// Per language: [title, report-button label, [[question, answer] x 9]]: 6 advent items, then broken / privacy / teaser (general).
const TXT = {
  en: ['FAQ & privacy', 'Report a problem', [
    ['How do I play a door?', 'Open today’s door and look at your card. When a phrase from your card shows up in the chat, the voice captions or the emoji riddle, tap that square fast. The faster you tap, the more points; a wrong tap costs 10. A full line is a bingo!'],
    ['Why is a door locked?', 'There is one door a day, and it opens at midnight in your calendar’s country. Tap a locked door to get a hint of what’s inside.'],
    ['How do points work?', 'You earn points for speed, +150 for a bingo, +100 for a full card, +100 for the golden star, +100 for playing on the day, plus a daily streak bonus. Only your first run of a door counts; replays are just practice.'],
    ['Teams and live rounds', 'Create a team or join one with a link or code. Everyone plays their own doors and you share a leaderboard. A live round lets you play the same door at the same moment together. Names must be unique within a team.'],
    ['Reminders', 'The 🔔 bell sends one notification when a new door opens, nothing else. Turn it off from the bell anytime. On iPhone, add the site to your Home Screen first.'],
    ['Nice or naughty?', 'A bonus game that unlocks once you’ve played today’s door. Play it as often as you like.'],
    ['Something looks broken', 'Close the app or tab completely and open it again, since updates load on a fresh start. Still broken? Use “🐞 Report a problem” below.'],
    ['Privacy', 'No account, no email, no cookies, no ads. We store only what the game needs: a random anonymous ID, the nickname you choose, your team and scores, and, only if you turn on reminders, a notification token. Settings and solo scores stay on your phone. Visits are counted anonymously with GoatCounter (no cookies, no personal data). Bug reports contain only your message, the page, your language and your browser name, and are sorted with Google’s Gemini AI, so please don’t put names or contact details in them. Teams expire after the season; leaving a team deletes your entry. Google reCAPTCHA runs in the background only to protect the game from bots; it sets no cookies of ours.'],
    ['Psst…', 'Presents are meant to be shaken. 🎁']]],
  cs: ['Časté dotazy a soukromí', 'Nahlásit problém', [
    ['Jak se hraje okénko?', 'Otevři dnešní okénko a podívej se na svou kartu. Když se fráze z karty objeví v chatu, v titulcích mluveného slova nebo v emoji hádance, rychle ťukni na to políčko. Čím rychleji, tím víc bodů; špatné ťuknutí stojí 10 bodů. Celá řada je bingo!'],
    ['Proč je okénko zamčené?', 'Každý den se otevře jedno okénko, a to o půlnoci v zemi tvého kalendáře. Ťukni na zamčené okénko a dostaneš nápovědu, co je uvnitř.'],
    ['Jak fungují body?', 'Body dostaneš za rychlost, +150 za bingo, +100 za plnou kartu, +100 za zlatou hvězdu, +100 za hru v daný den a navíc bonus za denní sérii. Počítá se jen první hra okénka; opakování je jen trénink.'],
    ['Týmy a živá kola', 'Založ tým, nebo se připoj odkazem či kódem. Každý hraje svá okénka a máte společný žebříček. V živém kole hrajete stejné okénko ve stejnou chvíli. Jména v týmu se nesmí opakovat.'],
    ['Připomenutí', 'Zvoneček 🔔 pošle jedno upozornění, když se otevře nové okénko, nic jiného. Kdykoli ho vypneš. Na iPhonu nejdřív přidej stránku na plochu.'],
    ['Hodný, nebo zlobivý?', 'Bonusová hra, která se odemkne po odehrání dnešního okénka. Hraj ji, kolikrát chceš.'],
    ['Něco nefunguje', 'Zavři aplikaci nebo kartu úplně a otevři ji znovu, aktualizace se načtou při novém startu. Pořád to nejde? Použij „🐞 Nahlásit problém“ dole.'],
    ['Soukromí', 'Žádný účet, e-mail, cookies ani reklamy. Ukládáme jen to, co hra potřebuje: náhodné anonymní ID, tebou zvolenou přezdívku, tým a body a jen když zapneš připomenutí, token pro notifikace. Nastavení a sólové body zůstávají v telefonu. Návštěvy se počítají anonymně přes GoatCounter (bez cookies a osobních údajů). Hlášení chyb obsahují jen tvou zprávu, stránku, jazyk a název prohlížeče a třídí je Google Gemini AI, takže do nich nepiš jména ani kontakty. Týmy po sezóně zanikají; opuštěním týmu se tvůj záznam smaže. Google reCAPTCHA běží na pozadí jen kvůli ochraně hry před boty; nenastavuje žádné naše cookies.'],
    ['Pssst…', 'Dárky jsou na to, aby se s nimi třáslo. 🎁']]],
  de: ['FAQ & Datenschutz', 'Problem melden', [
    ['Wie spiele ich ein Türchen?', 'Öffne das heutige Türchen und schau dir deine Karte an. Taucht eine Phrase von deiner Karte im Chat, in den Sprach-Untertiteln oder im Emoji-Rätsel auf, tippe schnell auf das Feld. Je schneller, desto mehr Punkte; ein falscher Tipp kostet 10. Eine volle Reihe ist ein Bingo!'],
    ['Warum ist ein Türchen gesperrt?', 'Es gibt ein Türchen pro Tag, und es öffnet sich um Mitternacht im Land deines Kalenders. Tipp auf ein gesperrtes Türchen, dann bekommst du einen Hinweis, was drin steckt.'],
    ['Wie funktionieren die Punkte?', 'Punkte gibt es für Tempo, +150 für ein Bingo, +100 für die volle Karte, +100 für den goldenen Stern, +100 fürs Spielen am Tag selbst und einen Bonus für deine Tagesserie. Nur dein erster Durchlauf eines Türchens zählt; Wiederholungen sind Training.'],
    ['Teams und Live-Runden', 'Erstelle ein Team oder tritt per Link oder Code bei. Jeder spielt seine eigenen Türchen, und ihr teilt euch eine Rangliste. In einer Live-Runde spielt ihr dasselbe Türchen gemeinsam zur selben Zeit. Namen müssen im Team einmalig sein.'],
    ['Erinnerungen', 'Die 🔔 schickt eine einzige Nachricht, wenn ein neues Türchen aufgeht, sonst nichts. Du kannst sie jederzeit ausschalten. Auf dem iPhone füge die Seite zuerst zum Home-Bildschirm hinzu.'],
    ['Brav oder frech?', 'Ein Bonusspiel, das sich freischaltet, sobald du das heutige Türchen gespielt hast. Spiel es, so oft du willst.'],
    ['Etwas funktioniert nicht', 'Schließ die App oder den Tab komplett und öffne sie neu, denn Updates laden beim frischen Start. Immer noch kaputt? Nutze unten „🐞 Problem melden“.'],
    ['Datenschutz', 'Kein Konto, keine E-Mail, keine Cookies, keine Werbung. Wir speichern nur, was das Spiel braucht: eine zufällige anonyme ID, deinen gewählten Spitznamen, dein Team und deine Punkte und, nur wenn du Erinnerungen einschaltest, ein Benachrichtigungs-Token. Einstellungen und Solo-Punkte bleiben auf deinem Handy. Besuche werden anonym mit GoatCounter gezählt (keine Cookies, keine personenbezogenen Daten). Fehlerberichte enthalten nur deine Nachricht, die Seite, deine Sprache und den Browsernamen und werden mit Googles Gemini-KI sortiert, schreib also bitte keine Namen oder Kontaktdaten hinein. Teams laufen nach der Saison ab; beim Verlassen eines Teams wird dein Eintrag gelöscht. Google reCAPTCHA läuft im Hintergrund nur, um das Spiel vor Bots zu schützen; wir setzen dadurch keine eigenen Cookies.'],
    ['Psst…', 'Geschenke sind zum Schütteln da. 🎁']]],
  fr: ['FAQ et confidentialité', 'Signaler un problème', [
    ['Comment jouer une case ?', 'Ouvre la case du jour et regarde ta carte. Quand une phrase de ta carte apparaît dans le chat, les sous-titres de la voix ou l’énigme en emojis, touche vite cette case. Plus tu es rapide, plus tu gagnes de points ; une erreur coûte 10. Une ligne complète, c’est un bingo !'],
    ['Pourquoi une case est-elle verrouillée ?', 'Il y a une case par jour, qui s’ouvre à minuit dans le pays de ton calendrier. Touche une case verrouillée pour avoir un indice sur ce qu’elle cache.'],
    ['Comment marchent les points ?', 'Tu gagnes des points selon ta vitesse, +150 pour un bingo, +100 pour une carte complète, +100 pour l’étoile dorée, +100 si tu joues le jour même, plus un bonus de série quotidienne. Seule ta première partie d’une case compte ; les suivantes sont de l’entraînement.'],
    ['Équipes et parties en direct', 'Crée une équipe ou rejoins-en une avec un lien ou un code. Chacun joue ses cases et vous partagez un classement. Une partie en direct permet de jouer la même case au même moment. Les noms doivent être uniques dans une équipe.'],
    ['Rappels', 'La cloche 🔔 envoie une seule notification quand une nouvelle case s’ouvre, rien d’autre. Tu peux la couper à tout moment. Sur iPhone, ajoute d’abord le site à l’écran d’accueil.'],
    ['Sage ou coquin ?', 'Un jeu bonus qui se débloque une fois la case du jour jouée. Rejoue-le autant que tu veux.'],
    ['Quelque chose ne marche pas', 'Ferme complètement l’appli ou l’onglet puis rouvre-le : les mises à jour se chargent au redémarrage. Toujours en panne ? Utilise « 🐞 Signaler un problème » ci-dessous.'],
    ['Confidentialité', 'Pas de compte, pas d’e-mail, pas de cookies, pas de pub. Nous ne gardons que ce qu’il faut au jeu : un identifiant anonyme aléatoire, le pseudo que tu choisis, ton équipe et tes scores et, seulement si tu actives les rappels, un jeton de notification. Les réglages et les scores solo restent sur ton téléphone. Les visites sont comptées anonymement avec GoatCounter (sans cookies ni données personnelles). Les signalements contiennent uniquement ton message, la page, ta langue et le nom du navigateur, et sont triés par l’IA Gemini de Google : n’y mets ni nom ni coordonnées. Les équipes expirent après la saison ; quitter une équipe supprime ton entrée. Google reCAPTCHA tourne en arrière-plan uniquement pour protéger le jeu des robots ; il ne dépose aucun cookie de notre part.'],
    ['Psst…', 'Les cadeaux, c’est fait pour être secoués. 🎁']]],
  es: ['Preguntas frecuentes y privacidad', 'Informar de un problema', [
    ['¿Cómo juego una puerta?', 'Abre la puerta de hoy y mira tu cartón. Cuando una frase de tu cartón aparezca en el chat, en los subtítulos de la voz o en el acertijo de emojis, toca esa casilla rápido. Cuanto más rápido, más puntos; un toque equivocado resta 10. ¡Una línea completa es bingo!'],
    ['¿Por qué hay una puerta bloqueada?', 'Hay una puerta al día y se abre a medianoche en el país de tu calendario. Toca una puerta bloqueada para ver una pista de lo que hay dentro.'],
    ['¿Cómo funcionan los puntos?', 'Ganas puntos por rapidez, +150 por bingo, +100 por cartón completo, +100 por la estrella dorada, +100 por jugar el mismo día y un bonus por racha diaria. Solo cuenta tu primera partida de cada puerta; repetir es práctica.'],
    ['Equipos y rondas en vivo', 'Crea un equipo o únete con un enlace o código. Cada uno juega sus puertas y compartís un ranking. En una ronda en vivo jugáis la misma puerta a la vez. Los nombres deben ser únicos dentro del equipo.'],
    ['Recordatorios', 'La campana 🔔 envía una sola notificación cuando se abre una puerta nueva, nada más. Puedes desactivarla cuando quieras. En iPhone, primero añade el sitio a la pantalla de inicio.'],
    ['¿Bueno o travieso?', 'Un juego extra que se desbloquea cuando has jugado la puerta de hoy. Juégalo las veces que quieras.'],
    ['Algo no funciona', 'Cierra la app o la pestaña del todo y vuelve a abrirla: las actualizaciones se cargan al empezar de nuevo. ¿Sigue fallando? Usa “🐞 Informar de un problema” aquí abajo.'],
    ['Privacidad', 'Sin cuenta, sin correo, sin cookies, sin anuncios. Solo guardamos lo que el juego necesita: un ID anónimo aleatorio, el apodo que elijas, tu equipo y tus puntos y, solo si activas los recordatorios, un token de notificaciones. Los ajustes y los puntos en solitario se quedan en tu móvil. Las visitas se cuentan de forma anónima con GoatCounter (sin cookies ni datos personales). Los informes de errores incluyen solo tu mensaje, la página, tu idioma y el nombre del navegador, y los clasifica la IA Gemini de Google, así que no pongas nombres ni datos de contacto. Los equipos caducan al terminar la temporada; al salir de un equipo se borra tu registro. Google reCAPTCHA funciona en segundo plano solo para proteger el juego de los bots; no usamos cookies propias para ello.'],
    ['Psst…', 'Los regalos están para sacudirlos. 🎁']]],
  it: ['FAQ e privacy', 'Segnala un problema', [
    ['Come si gioca una casella?', 'Apri la casella di oggi e guarda la tua cartella. Quando una frase della cartella compare nella chat, nei sottotitoli della voce o nell’indovinello di emoji, tocca subito quel quadrato. Più sei veloce, più punti fai; un tocco sbagliato ne costa 10. Una linea completa è bingo!'],
    ['Perché una casella è bloccata?', 'C’è una casella al giorno e si apre a mezzanotte nel paese del tuo calendario. Tocca una casella bloccata per avere un indizio su cosa c’è dentro.'],
    ['Come funzionano i punti?', 'Guadagni punti con la velocità, +150 per il bingo, +100 per la cartella piena, +100 per la stella dorata, +100 se giochi nel giorno stesso e un bonus per la serie giornaliera. Conta solo la prima partita di una casella; le altre sono allenamento.'],
    ['Squadre e round live', 'Crea una squadra o unisciti con un link o un codice. Ognuno gioca le proprie caselle e avete una classifica comune. In un round live giocate la stessa casella nello stesso momento. I nomi devono essere unici nella squadra.'],
    ['Promemoria', 'La campanella 🔔 manda una sola notifica quando si apre una nuova casella, nient’altro. Puoi disattivarla quando vuoi. Su iPhone aggiungi prima il sito alla schermata Home.'],
    ['Buono o cattivo?', 'Un gioco bonus che si sblocca dopo aver giocato la casella di oggi. Giocalo quante volte vuoi.'],
    ['Qualcosa non va', 'Chiudi del tutto l’app o la scheda e riaprila: gli aggiornamenti si caricano a un nuovo avvio. Ancora problemi? Usa “🐞 Segnala un problema” qui sotto.'],
    ['Privacy', 'Niente account, niente email, niente cookie, niente pubblicità. Conserviamo solo ciò che serve al gioco: un ID anonimo casuale, il soprannome che scegli, la tua squadra e i punteggi e, solo se attivi i promemoria, un token di notifica. Impostazioni e punteggi solitari restano sul telefono. Le visite sono contate in modo anonimo con GoatCounter (senza cookie né dati personali). Le segnalazioni contengono solo il tuo messaggio, la pagina, la lingua e il nome del browser e sono smistate con l’IA Gemini di Google, quindi non scriverci nomi o recapiti. Le squadre scadono a fine stagione; uscire da una squadra cancella la tua voce. Google reCAPTCHA funziona in background solo per proteggere il gioco dai bot; non imposta cookie nostri.'],
    ['Psst…', 'I regali si fanno per essere scossi. 🎁']]],
  ar: ['الأسئلة الشائعة والخصوصية', 'الإبلاغ عن مشكلة', [
    ['كيف ألعب باباً؟', 'افتح باب اليوم وانظر إلى بطاقتك. عندما تظهر عبارة من بطاقتك في الدردشة أو في ترجمة الصوت أو في لغز الإيموجي، اضغط على هذا المربع بسرعة. كلما كنت أسرع حصلت على نقاط أكثر، والضغطة الخاطئة تكلّفك 10 نقاط. الصف الكامل يعني بنغو!'],
    ['لماذا الباب مقفل؟', 'هناك باب واحد كل يوم، ويُفتح عند منتصف الليل في بلد تقويمك. اضغط على الباب المقفل لتحصل على تلميح عمّا بداخله.'],
    ['كيف تُحسب النقاط؟', 'تحصل على نقاط للسرعة، و+150 للبنغو، و+100 للبطاقة الكاملة، و+100 للنجمة الذهبية، و+100 للعب في اليوم نفسه، مع مكافأة للمواظبة اليومية. تُحتسب أول مرة تلعب فيها الباب فقط، والإعادة للتدريب.'],
    ['الفِرق والجولات المباشرة', 'أنشئ فريقاً أو انضم إلى فريق برابط أو رمز. يلعب كل شخص أبوابه، وتشاركون لوحة ترتيب واحدة. في الجولة المباشرة تلعبون الباب نفسه في اللحظة نفسها معاً. يجب أن تكون الأسماء فريدة داخل الفريق.'],
    ['التذكيرات', 'جرس 🔔 يرسل إشعاراً واحداً عند فتح باب جديد، ولا شيء غير ذلك. يمكنك إيقافه من الجرس في أي وقت. على الآيفون، أضف الموقع إلى الشاشة الرئيسية أولاً.'],
    ['مطيع أم شقي؟', 'لعبة إضافية تُفتح بعد أن تلعب باب اليوم. العبها كما تشاء.'],
    ['شيء لا يعمل', 'أغلق التطبيق أو التبويب تماماً ثم افتحه من جديد، فالتحديثات تُحمَّل عند البدء من جديد. إن استمرت المشكلة فاستخدم «🐞 الإبلاغ عن مشكلة» بالأسفل.'],
    ['الخصوصية', 'بلا حساب ولا بريد إلكتروني ولا ملفات تعريف ارتباط ولا إعلانات. نحفظ فقط ما تحتاجه اللعبة: معرّفاً مجهولاً عشوائياً، والاسم المستعار الذي تختاره، وفريقك ونقاطك، ورمز الإشعارات إذا فعّلت التذكيرات فقط. تبقى الإعدادات والنقاط الفردية على هاتفك. تُحسب الزيارات دون هوية عبر GoatCounter (بلا ملفات تعريف ارتباط ولا بيانات شخصية). تحتوي بلاغات الأخطاء على رسالتك والصفحة ولغتك واسم المتصفح فقط، ويفرزها ذكاء Gemini من Google، فلا تكتب فيها أسماء أو بيانات اتصال. تنتهي الفِرق بنهاية الموسم، ومغادرة الفريق تحذف سجلّك. يعمل Google reCAPTCHA في الخلفية فقط لحماية اللعبة من الروبوتات، ولا نضع بسببه أي ملفات تعريف ارتباط خاصة بنا.'],
    ['ششش…', 'الهدايا خُلقت لتُهَزّ. 🎁']]],
  'pt-BR': ['Perguntas frequentes e privacidade', 'Relatar um problema', [
    ['Como jogo uma portinha?', 'Abra a portinha de hoje e olhe sua cartela. Quando uma frase da cartela aparecer no chat, nas legendas da voz ou no enigma de emojis, toque rápido nesse quadrado. Quanto mais rápido, mais pontos; um toque errado custa 10. Uma linha completa é bingo!'],
    ['Por que uma portinha está trancada?', 'Tem uma portinha por dia, e ela abre à meia-noite no país do seu calendário. Toque numa portinha trancada para ganhar uma dica do que tem dentro.'],
    ['Como funcionam os pontos?', 'Você ganha pontos pela rapidez, +150 por bingo, +100 por cartela cheia, +100 pela estrela dourada, +100 por jogar no próprio dia e um bônus de sequência diária. Só a primeira partida de cada portinha vale; repetir é treino.'],
    ['Equipes e rodadas ao vivo', 'Crie uma equipe ou entre com um link ou código. Cada um joga suas portinhas e vocês dividem um ranking. Numa rodada ao vivo, todos jogam a mesma portinha ao mesmo tempo. Os nomes precisam ser únicos na equipe.'],
    ['Lembretes', 'O sininho 🔔 manda uma única notificação quando abre uma portinha nova, mais nada. Dá para desligar a qualquer hora. No iPhone, primeiro adicione o site à Tela de Início.'],
    ['Bonzinho ou levado?', 'Um jogo bônus que libera depois que você joga a portinha de hoje. Jogue quantas vezes quiser.'],
    ['Algo parece quebrado', 'Feche o app ou a aba por completo e abra de novo, porque as atualizações carregam numa abertura nova. Continua com problema? Use “🐞 Relatar um problema” logo abaixo.'],
    ['Privacidade', 'Sem conta, sem e-mail, sem cookies, sem anúncios. Guardamos só o que o jogo precisa: um ID anônimo aleatório, o apelido que você escolhe, sua equipe e pontuação e, só se você ativar os lembretes, um token de notificação. Configurações e pontos solo ficam no seu celular. As visitas são contadas de forma anônima com o GoatCounter (sem cookies nem dados pessoais). Os relatos de problemas levam só sua mensagem, a página, seu idioma e o nome do navegador, e são organizados pela IA Gemini do Google, então não coloque nomes nem contatos. As equipes expiram após a temporada; sair de uma equipe apaga seu registro. O Google reCAPTCHA roda em segundo plano só para proteger o jogo contra bots; não definimos cookies nossos por causa dele.'],
    ['Psiu…', 'Presente é pra ser sacudido. 🎁']]],
  'pt-PT': ['Perguntas frequentes e privacidade', 'Reportar um problema', [
    ['Como jogo uma janelinha?', 'Abre a janelinha de hoje e olha para o teu cartão. Quando uma frase do cartão aparecer no chat, nas legendas da voz ou no enigma de emojis, toca depressa nesse quadrado. Quanto mais depressa, mais pontos; um toque errado custa 10. Uma linha completa é bingo!'],
    ['Porque está uma janelinha bloqueada?', 'Há uma janelinha por dia e abre à meia-noite no país do teu calendário. Toca numa janelinha bloqueada para teres uma pista do que lá está.'],
    ['Como funcionam os pontos?', 'Ganhas pontos pela rapidez, +150 por bingo, +100 por cartão cheio, +100 pela estrela dourada, +100 por jogar no próprio dia e um bónus de sequência diária. Só conta a tua primeira jogada de cada janelinha; repetir é treino.'],
    ['Equipas e rondas ao vivo', 'Cria uma equipa ou junta-te com um link ou código. Cada um joga as suas janelinhas e partilhais uma tabela de classificação. Numa ronda ao vivo jogam a mesma janelinha ao mesmo tempo. Os nomes têm de ser únicos na equipa.'],
    ['Lembretes', 'O sino 🔔 envia uma única notificação quando abre uma janelinha nova, mais nada. Podes desligá-lo quando quiseres. No iPhone, adiciona primeiro o site ao ecrã principal.'],
    ['Bem-comportado ou marreta?', 'Um jogo bónus que desbloqueia depois de jogares a janelinha de hoje. Joga quantas vezes quiseres.'],
    ['Algo parece avariado', 'Fecha por completo a app ou o separador e abre de novo, porque as atualizações carregam num arranque novo. Continua mal? Usa “🐞 Reportar um problema” em baixo.'],
    ['Privacidade', 'Sem conta, sem e-mail, sem cookies, sem anúncios. Guardamos só o que o jogo precisa: um ID anónimo aleatório, a alcunha que escolhes, a tua equipa e pontuação e, só se ativares os lembretes, um token de notificação. As definições e os pontos a solo ficam no teu telemóvel. As visitas são contadas anonimamente com o GoatCounter (sem cookies nem dados pessoais). Os reportes levam só a tua mensagem, a página, o teu idioma e o nome do navegador, e são organizados pela IA Gemini da Google, por isso não coloques nomes nem contactos. As equipas expiram no fim da temporada; sair de uma equipa apaga o teu registo. O Google reCAPTCHA corre em segundo plano só para proteger o jogo contra bots; não definimos cookies nossos por causa dele.'],
    ['Psst…', 'Os presentes são para abanar. 🎁']]],
  ja: ['よくある質問とプライバシー', '問題を報告', [
    ['ドアはどう遊ぶの？', '今日のドアを開いて、自分のカードを見てください。カードの言葉がチャットや音声の字幕、絵文字クイズに出てきたら、そのマスをすばやくタップ。早いほど高得点で、まちがえると10点引かれます。1列そろえばビンゴです！'],
    ['ドアが閉まっているのはなぜ？', 'ドアは1日1つで、カレンダーの国の午前0時に開きます。閉まっているドアをタップすると、中身のヒントが見られます。'],
    ['ポイントの仕組みは？', 'スピードでポイントがもらえ、ビンゴで+150、カード全部で+100、金の星で+100、当日に遊ぶと+100、さらに毎日続けるボーナスもあります。カウントされるのは各ドアの最初の1回だけで、2回目以降は練習です。'],
    ['チームとライブラウンド', 'チームを作るか、リンクやコードで参加します。ドアはそれぞれ遊び、ランキングはみんなで共有。ライブラウンドでは同じドアを同じタイミングで一緒に遊べます。チーム内で名前はかぶれません。'],
    ['リマインダー', '🔔ベルをオンにすると、新しいドアが開いたときに1回だけ通知します。それ以外は送りません。ベルからいつでもオフにできます。iPhoneでは先にサイトをホーム画面に追加してください。'],
    ['いい子？わるい子？', '今日のドアを遊ぶと解放されるおまけゲームです。何度でも遊べます。'],
    ['うまく動かないときは', 'アプリやタブを完全に閉じてから開き直してください。更新は起動し直したときに読み込まれます。それでも直らなければ、下の「🐞 問題を報告」をどうぞ。'],
    ['プライバシー', 'アカウント、メール、Cookie、広告はありません。保存するのはゲームに必要なものだけ：ランダムな匿名ID、あなたが決めたニックネーム、チームとスコア、そしてリマインダーをオンにした場合のみ通知トークンです。設定とひとり用スコアはスマホの中にだけ残ります。訪問数はGoatCounterで匿名集計します（Cookieも個人データもなし）。不具合報告に含まれるのはメッセージ、ページ、言語、ブラウザ名だけで、GoogleのGemini AIで振り分けます。名前や連絡先は書かないでください。チームはシーズン終了で期限切れになり、チームを抜けると自分の記録は削除されます。 Google reCAPTCHAはゲームをボットから守るためだけにバックグラウンドで動作し、当サイト独自のCookieは使いません。'],
    ['しーっ…', 'プレゼントは振ってみるものです。🎁']]],
  ko: ['자주 묻는 질문 & 개인정보', '문제 신고', [
    ['문은 어떻게 플레이하나요?', '오늘의 문을 열고 내 카드를 보세요. 카드에 있는 문구가 채팅, 음성 자막, 이모지 수수께끼에 나오면 그 칸을 빠르게 누르세요. 빠를수록 점수가 높고, 잘못 누르면 10점이 깎여요. 한 줄을 완성하면 빙고예요!'],
    ['문이 왜 잠겨 있나요?', '문은 하루에 하나씩, 내 달력 나라의 자정에 열려요. 잠긴 문을 누르면 안에 뭐가 있는지 힌트를 볼 수 있어요.'],
    ['점수는 어떻게 계산돼요?', '속도에 따라 점수를 받고, 빙고 +150, 카드 전체 +100, 황금 별 +100, 당일 플레이 +100, 그리고 매일 이어가는 보너스가 있어요. 각 문의 첫 플레이만 점수로 인정되고, 다시 하는 건 연습이에요.'],
    ['팀과 라이브 라운드', '팀을 만들거나 링크 또는 코드로 참여하세요. 각자 자기 문을 플레이하고 순위표는 함께 봐요. 라이브 라운드에서는 같은 문을 같은 시간에 함께 플레이해요. 팀 안에서 이름은 겹치면 안 돼요.'],
    ['알림', '🔔 벨을 켜면 새 문이 열릴 때 알림이 딱 한 번 와요. 다른 알림은 없어요. 벨에서 언제든 끌 수 있어요. 아이폰은 먼저 사이트를 홈 화면에 추가하세요.'],
    ['착한 아이? 나쁜 아이?', '오늘의 문을 플레이하면 열리는 보너스 게임이에요. 몇 번이든 즐기세요.'],
    ['뭔가 이상해요', '앱이나 탭을 완전히 닫았다가 다시 열어 보세요. 업데이트는 새로 시작할 때 불러와요. 그래도 안 되면 아래의 “🐞 문제 신고”를 이용해 주세요.'],
    ['개인정보', '계정, 이메일, 쿠키, 광고가 없어요. 게임에 꼭 필요한 것만 저장해요. 무작위 익명 ID, 내가 정한 닉네임, 팀과 점수, 그리고 알림을 켰을 때만 알림 토큰이에요. 설정과 혼자 하기 점수는 내 폰에만 남아요. 방문 수는 GoatCounter로 익명 집계해요(쿠키와 개인 정보 없음). 문제 신고에는 메시지, 페이지, 언어, 브라우저 이름만 담기고 Google의 Gemini AI로 분류해요. 이름이나 연락처는 적지 마세요. 팀은 시즌이 끝나면 만료되고, 팀을 나가면 내 기록이 삭제돼요. Google reCAPTCHA는 게임을 봇으로부터 보호하는 용도로만 백그라운드에서 실행되며, 우리 쪽 쿠키는 설정하지 않아요.'],
    ['쉿…', '선물은 흔들어 보라고 있는 거예요. 🎁']]],
  hi: ['अक्सर पूछे सवाल और गोपनीयता', 'समस्या बताएँ', [
    ['दरवाज़ा कैसे खेलें?', 'आज का दरवाज़ा खोलें और अपना कार्ड देखें। जब कार्ड का कोई वाक्यांश चैट, आवाज़ के कैप्शन या इमोजी पहेली में दिखे, तो उस खाने को जल्दी से टैप करें। जितनी तेज़ी, उतने ज़्यादा पॉइंट; गलत टैप पर 10 कटते हैं। पूरी लाइन भर गई तो बिंगो!'],
    ['दरवाज़ा बंद क्यों है?', 'हर दिन एक दरवाज़ा खुलता है, और वह आपके कैलेंडर वाले देश में आधी रात को खुलता है। बंद दरवाज़े पर टैप करें, अंदर क्या है उसका इशारा मिलेगा।'],
    ['पॉइंट कैसे मिलते हैं?', 'तेज़ी के पॉइंट मिलते हैं, बिंगो पर +150, पूरा कार्ड भरने पर +100, सुनहरे सितारे पर +100, उसी दिन खेलने पर +100 और रोज़ खेलते रहने का बोनस। हर दरवाज़े की सिर्फ़ पहली बार की बारी गिनी जाती है; दोबारा खेलना अभ्यास है।'],
    ['टीम और लाइव राउंड', 'टीम बनाएँ या लिंक या कोड से जुड़ें। सब अपने-अपने दरवाज़े खेलते हैं और लीडरबोर्ड साझा रहता है। लाइव राउंड में सब एक ही दरवाज़ा एक ही समय पर साथ खेलते हैं। टीम में हर नाम अलग होना चाहिए।'],
    ['रिमाइंडर', '🔔 घंटी नया दरवाज़ा खुलने पर बस एक नोटिफ़िकेशन भेजती है, और कुछ नहीं। इसे घंटी से कभी भी बंद कर सकते हैं। iPhone पर पहले साइट को होम स्क्रीन पर जोड़ें।'],
    ['अच्छे या शरारती?', 'एक बोनस गेम, जो आज का दरवाज़ा खेलने के बाद खुलता है। जितनी बार चाहें खेलें।'],
    ['कुछ ठीक नहीं चल रहा', 'ऐप या टैब को पूरी तरह बंद करके दोबारा खोलें, क्योंकि अपडेट नई शुरुआत पर लोड होते हैं। फिर भी दिक्कत हो तो नीचे “🐞 समस्या बताएँ” इस्तेमाल करें।'],
    ['गोपनीयता', 'कोई खाता नहीं, ईमेल नहीं, कुकीज़ नहीं, विज्ञापन नहीं। हम सिर्फ़ वही रखते हैं जो गेम को चाहिए: एक रैंडम गुमनाम आईडी, आपका चुना हुआ उपनाम, आपकी टीम और स्कोर, और सिर्फ़ रिमाइंडर चालू करने पर एक नोटिफ़िकेशन टोकन। सेटिंग और अकेले खेले स्कोर आपके फ़ोन में ही रहते हैं। विज़िट GoatCounter से गुमनाम रूप से गिने जाते हैं (कुकीज़ या निजी डेटा नहीं)। बग रिपोर्ट में सिर्फ़ आपका संदेश, पेज, भाषा और ब्राउज़र का नाम होता है, और उन्हें Google के Gemini AI से छाँटा जाता है, इसलिए उनमें नाम या संपर्क विवरण न लिखें। सीज़न के बाद टीमें खत्म हो जाती हैं; टीम छोड़ने पर आपकी एंट्री हट जाती है। Google reCAPTCHA केवल गेम को बॉट से बचाने के लिए बैकग्राउंड में चलता है; हमारी अपनी कोई कुकी नहीं लगती।'],
    ['श्श्श…', 'तोहफ़े हिलाने के लिए ही होते हैं। 🎁']]],
  fil: ['FAQ at privacy', 'Mag-report ng problema', [
    ['Paano maglaro ng pinto?', 'Buksan ang pinto ngayong araw at tingnan ang card mo. Kapag lumabas ang parirala sa card mo sa chat, voice captions o emoji riddle, mabilis na i-tap ang square na iyon. Habang mas mabilis, mas maraming puntos; ang maling tap ay bawas 10. Ang buong linya ay bingo!'],
    ['Bakit naka-lock ang pinto?', 'May isang pinto kada araw, at bumubukas ito sa hatinggabi sa bansa ng kalendaryo mo. I-tap ang naka-lock na pinto para makakuha ng hint kung ano ang nasa loob.'],
    ['Paano gumagana ang puntos?', 'May puntos para sa bilis, +150 sa bingo, +100 sa buong card, +100 sa golden star, +100 sa paglalaro mismo sa araw na iyon, at bonus sa daily streak. Ang unang laro lang ng bawat pinto ang bibilangin; practice na ang ulit.'],
    ['Mga team at live round', 'Gumawa ng team o sumali gamit ang link o code. Bawat isa ay naglalaro ng sarili nilang pinto at iisa ang leaderboard. Sa live round, sabay-sabay ninyong nilalaro ang parehong pinto. Dapat kakaiba ang pangalan sa loob ng team.'],
    ['Mga paalala', 'Ang 🔔 bell ay magpapadala ng isang notification kapag may bagong pinto, wala nang iba. Puwede mo itong i-off anumang oras. Sa iPhone, idagdag muna ang site sa Home Screen.'],
    ['Mabait o pasaway?', 'Bonus game na magbubukas pagkatapos mong laruin ang pinto ngayong araw. Laruin ito kahit ilang beses.'],
    ['May mukhang sira', 'Isara nang buo ang app o tab at buksan ulit, dahil nilo-load ang mga update sa bagong simula. Sira pa rin? Gamitin ang “🐞 Mag-report ng problema” sa ibaba.'],
    ['Privacy', 'Walang account, walang email, walang cookies, walang ads. Ang itinatabi lang namin ay ang kailangan ng laro: random na anonymous ID, ang nickname na pinili mo, ang team at puntos mo, at, kung i-on mo lang ang reminders, isang notification token. Ang settings at solo scores ay nasa phone mo lang. Anonymous na binibilang ang mga bisita gamit ang GoatCounter (walang cookies, walang personal data). Ang bug reports ay may laman lang na mensahe mo, ang page, wika mo at pangalan ng browser, at inaayos gamit ang Gemini AI ng Google, kaya huwag maglagay ng pangalan o contact details. Nag-e-expire ang mga team pagkatapos ng season; kapag umalis ka sa team, buburahin ang entry mo. Tumatakbo sa background ang Google reCAPTCHA para lang protektahan ang laro laban sa bots; hindi ito nagse-set ng sarili naming cookies.'],
    ['Psst…', 'Ang mga regalo ay para kalugin. 🎁']]],
  nl: ['FAQ & privacy', 'Probleem melden', [
    ['Hoe speel ik een deurtje?', 'Open het deurtje van vandaag en kijk naar je kaart. Zie je een zin van je kaart in de chat, de ondertiteling van de stem of de emoji-raadsel, tik dan snel op dat vakje. Hoe sneller, hoe meer punten; een foute tik kost 10. Een volle rij is bingo!'],
    ['Waarom zit een deurtje op slot?', 'Er is één deurtje per dag, en het gaat open om middernacht in het land van je kalender. Tik op een deurtje dat op slot zit voor een hint over wat erin zit.'],
    ['Hoe werken de punten?', 'Je krijgt punten voor snelheid, +150 voor bingo, +100 voor een volle kaart, +100 voor de gouden ster, +100 voor spelen op de dag zelf en een bonus voor je dagelijkse reeks. Alleen je eerste ronde van een deurtje telt; opnieuw spelen is oefenen.'],
    ['Teams en live rondes', 'Maak een team of doe mee met een link of code. Iedereen speelt zijn eigen deurtjes en jullie delen een ranglijst. In een live ronde spelen jullie hetzelfde deurtje op hetzelfde moment. Namen moeten uniek zijn binnen een team.'],
    ['Herinneringen', 'De 🔔 stuurt één melding als er een nieuw deurtje opengaat, verder niets. Je zet hem altijd uit via de bel. Op iPhone voeg je de site eerst toe aan je beginscherm.'],
    ['Braaf of stout?', 'Een bonusspel dat opengaat zodra je het deurtje van vandaag hebt gespeeld. Speel het zo vaak je wilt.'],
    ['Er lijkt iets stuk', 'Sluit de app of tab helemaal af en open hem opnieuw, want updates laden bij een verse start. Nog steeds stuk? Gebruik hieronder “🐞 Probleem melden”.'],
    ['Privacy', 'Geen account, geen e-mail, geen cookies, geen advertenties. We bewaren alleen wat het spel nodig heeft: een willekeurig anoniem ID, je gekozen bijnaam, je team en scores en, alleen als je herinneringen aanzet, een meldingstoken. Instellingen en soloscores blijven op je telefoon. Bezoeken worden anoniem geteld met GoatCounter (geen cookies, geen persoonsgegevens). Probleemmeldingen bevatten alleen je bericht, de pagina, je taal en je browsernaam en worden gesorteerd met Googles Gemini-AI, dus zet er geen namen of contactgegevens in. Teams verlopen na het seizoen; een team verlaten wist je gegevens. Google reCAPTCHA draait op de achtergrond alleen om het spel tegen bots te beschermen; er worden geen eigen cookies van ons door geplaatst.'],
    ['Psst…', 'Cadeautjes zijn om te schudden. 🎁']]],
};
// Main-game section per language: [[section headings: bingo, advent, general], [[q, a] x5], extra privacy sentence].
const BINGO = {
  en: [['🎯 Buzzword Bingo', '🎄 Advent calendar', '⚙️ General'], [
    ['How do I play?', 'Pick a theme and keep the card open during a meeting, call or event. Tick a phrase when you hear it; a full line wins.'],
    ['How do I play with others?', `Open “👥 Play together”, create a room and share the 6-letter code or the link, or join with a friend’s code. The host chooses one shared board or individual cards, and the first line wins live for everyone. Names must be unique in a room.`],
    ['Can I use my own words?', 'Yes: choose ✏️ Custom and paste at least 24 phrases, one per line or separated by commas, plus an optional free square. In a room, the host’s words go to everyone.'],
    ['Themes and languages', 'The website language and the card language can differ: change the website language with 🌐 and the card language when you pick a theme. In a room, the host sets the card language. New themes show up as tiles.'],
    ['Print a card', 'Tap “Print / PDF” to print your card or save it as a PDF.']],
    'On the main page, a room stores your nickname and ticked squares only while the room exists; ending it deletes everything, and idle rooms are deleted automatically after 24 hours.'],
  cs: [['🎯 Buzzword Bingo', '🎄 Adventní kalendář', '⚙️ Obecné'], [
    ['Jak se hraje?', 'Vyber téma a nech si kartu otevřenou na poradě, hovoru nebo akci. Když uslyšíš frázi, odškrtni ji; vyhrává plná řada.'],
    ['Jak hrát s ostatními?', 'Otevři „👥 Hrát s ostatními“, vytvoř místnost a pošli ostatním šestimístný kód nebo odkaz, nebo se připoj kódem kamaráda. Hostitel zvolí společnou tabulku, nebo karty pro každého, a první řada vyhrává živě pro všechny. Jména v místnosti musí být jedinečná.'],
    ['Můžu použít vlastní slova?', 'Ano: vyber ✏️ Vlastní a vlož alespoň 24 frází, každou na nový řádek nebo oddělené čárkami, plus volitelné volné políčko. V místnosti jdou hostitelova slova k ostatním.'],
    ['Témata a jazyky', 'Jazyk webu a jazyk karty se mohou lišit: jazyk webu změníš přes 🌐, jazyk karty při výběru tématu. V místnosti jazyk karty určuje hostitel. Nová témata se objeví jako dlaždice.'],
    ['Vytisknout kartu', 'Klepni na „Tisk / PDF“ a kartu vytiskni nebo ulož jako PDF.']],
    'Místnosti na hlavní stránce ukládají přezdívku a odškrtnutá políčka jen po dobu, kdy místnost existuje; nečinné místnosti se po 24 hodinách mažou automaticky.'],
  de: [['🎯 Buzzword-Bingo', '🎄 Adventskalender', '⚙️ Allgemein'], [
    ['Wie spiele ich?', 'Wähle ein Thema und lass die Karte im Meeting, im Call oder bei der Veranstaltung offen. Hörst du eine Phrase, hak sie ab; eine volle Reihe gewinnt.'],
    ['Wie spiele ich mit anderen?', 'Öffne „👥 Zusammen spielen“, erstelle einen Raum und teile den 6-stelligen Code oder den Link, oder tritt mit dem Code eines Freundes bei. Der Host wählt ein gemeinsames Brett oder einzelne Karten, und die erste Reihe gewinnt live für alle. Namen müssen im Raum einmalig sein.'],
    ['Kann ich eigene Wörter nehmen?', 'Ja: Wähle ✏️ Eigenes und füge mindestens 24 Phrasen ein, eine pro Zeile oder durch Kommas getrennt, dazu optional ein Freifeld. In einem Raum gehen die Wörter des Hosts an alle.'],
    ['Themen und Sprachen', 'Website-Sprache und Kartensprache können verschieden sein: Die Website-Sprache änderst du über 🌐, die Kartensprache bei der Themenwahl. In einem Raum legt der Host die Kartensprache fest. Neue Themen erscheinen als Kacheln.'],
    ['Karte drucken', 'Tipp auf „Drucken / PDF“, um deine Karte zu drucken oder als PDF zu speichern.']],
    'Räume auf der Hauptseite speichern deinen Spitznamen und die abgehakten Felder nur, solange der Raum existiert; inaktive Räume werden nach 24 Stunden automatisch gelöscht.'],
  fr: [['🎯 Buzzword Bingo', '🎄 Calendrier de l’Avent', '⚙️ Général'], [
    ['Comment jouer ?', 'Choisis un thème et garde la carte ouverte pendant une réunion, un appel ou un événement. Coche une phrase quand tu l’entends ; une ligne complète gagne.'],
    ['Comment jouer avec d’autres ?', 'Ouvre « 👥 Jouer ensemble », crée une salle et partage le code à 6 lettres ou le lien, ou rejoins la salle d’un ami avec son code. L’hôte choisit un plateau commun ou une carte par joueur, et la première ligne gagne en direct pour tout le monde. Les noms doivent être uniques dans une salle.'],
    ['Puis-je utiliser mes propres mots ?', 'Oui : choisis ✏️ Perso et colle au moins 24 phrases, une par ligne ou séparées par des virgules, plus une case libre facultative. Dans une salle, les mots de l’hôte sont pour tous.'],
    ['Thèmes et langues', 'La langue du site et celle de la carte peuvent différer : change la langue du site avec 🌐 et celle de la carte en choisissant un thème. Dans une salle, c’est l’hôte qui fixe la langue de la carte. Les nouveaux thèmes apparaissent sous forme de tuiles.'],
    ['Imprimer une carte', 'Touche « Imprimer / PDF » pour imprimer ta carte ou l’enregistrer en PDF.']],
    'Sur la page principale, une salle ne conserve ton pseudo et tes cases cochées que tant qu’elle existe ; les salles inactives sont supprimées automatiquement au bout de 24 heures.'],
  es: [['🎯 Bingo de palabras de moda', '🎄 Calendario de Adviento', '⚙️ General'], [
    ['¿Cómo se juega?', 'Elige un tema y deja el cartón abierto durante una reunión, una llamada o un evento. Marca cada frase cuando la oigas; gana una línea completa.'],
    ['¿Cómo juego con otros?', 'Abre “👥 Jugar juntos”, crea una sala y comparte el código de 6 letras o el enlace, o únete con el código de un amigo. El anfitrión elige un tablero compartido o un cartón para cada uno, y la primera línea gana en directo para todos. Los nombres deben ser únicos en la sala.'],
    ['¿Puedo usar mis propias palabras?', 'Sí: elige ✏️ Personalizado y pega al menos 24 frases, una por línea o separadas por comas, y si quieres una casilla libre. En una sala, las palabras del anfitrión llegan a todos.'],
    ['Temas e idiomas', 'El idioma del sitio y el del cartón pueden ser distintos: cambia el del sitio con 🌐 y el del cartón al elegir un tema. En una sala, el anfitrión fija el idioma del cartón. Los temas nuevos aparecen como fichas.'],
    ['Imprimir un cartón', 'Toca “Imprimir / PDF” para imprimir tu cartón o guardarlo como PDF.']],
    'En la página principal, una sala guarda tu apodo y las casillas marcadas solo mientras exista; las salas inactivas se borran solas a las 24 horas.'],
  it: [['🎯 Buzzword Bingo', '🎄 Calendario dell’Avvento', '⚙️ Generale'], [
    ['Come si gioca?', 'Scegli un tema e tieni la cartella aperta durante una riunione, una call o un evento. Segna una frase quando la senti; vince una linea completa.'],
    ['Come gioco con altri?', 'Apri “👥 Gioca insieme”, crea una stanza e condividi il codice di 6 lettere o il link, oppure entra con il codice di un amico. L’host sceglie un tabellone condiviso o una cartella a testa, e la prima linea vince in diretta per tutti. I nomi devono essere unici nella stanza.'],
    ['Posso usare parole mie?', 'Sì: scegli ✏️ Personalizzato e incolla almeno 24 frasi, una per riga o separate da virgole, più una casella libera facoltativa. In una stanza le parole dell’host arrivano a tutti.'],
    ['Temi e lingue', 'La lingua del sito e quella della cartella possono essere diverse: cambia quella del sito con 🌐 e quella della cartella scegliendo un tema. In una stanza la lingua della cartella la decide l’host. I nuovi temi compaiono come riquadri.'],
    ['Stampare una cartella', 'Tocca “Stampa / PDF” per stampare la cartella o salvarla come PDF.']],
    'Nella pagina principale una stanza conserva il tuo soprannome e le caselle segnate solo finché esiste; le stanze inattive vengono eliminate automaticamente dopo 24 ore.'],
  ar: [['🎯 بنغو العبارات الرنّانة', '🎄 تقويم المجيء', '⚙️ عام'], [
    ['كيف ألعب؟', 'اختر موضوعاً وأبقِ البطاقة مفتوحة أثناء اجتماع أو مكالمة أو فعالية. ضع علامة على العبارة عندما تسمعها، والصف الكامل يفوز.'],
    ['كيف ألعب مع الآخرين؟', 'افتح «👥 العب مع الآخرين» وأنشئ غرفة وشارك الرمز المكوّن من 6 أحرف أو الرابط، أو انضم برمز صديقك. يختار المضيف لوحة مشتركة أو بطاقة لكل لاعب، ويفوز أول صف مباشرةً أمام الجميع. يجب أن تكون الأسماء فريدة داخل الغرفة.'],
    ['هل يمكنني استخدام كلماتي؟', 'نعم: اختر ✏️ مخصص والصق 24 عبارة على الأقل، واحدة في كل سطر أو مفصولة بفواصل، مع مربع مجاني اختياري. في الغرفة تصل كلمات المضيف إلى الجميع.'],
    ['المواضيع واللغات', 'يمكن أن تختلف لغة الموقع عن لغة البطاقة: غيّر لغة الموقع من 🌐 ولغة البطاقة عند اختيار الموضوع. في الغرفة يحدد المضيف لغة البطاقة. تظهر المواضيع الجديدة على شكل بلاطات.'],
    ['طباعة بطاقة', 'اضغط «طباعة / PDF» لطباعة بطاقتك أو حفظها بصيغة PDF.']],
    'في الصفحة الرئيسية، تحفظ الغرفة اسمك المستعار والمربعات التي علّمتها طالما أن الغرفة قائمة فقط، وتُحذف الغرف الخاملة تلقائياً بعد 24 ساعة.'],
  'pt-BR': [['🎯 Bingo de palavras da moda', '🎄 Calendário do Advento', '⚙️ Geral'], [
    ['Como jogo?', 'Escolha um tema e deixe a cartela aberta numa reunião, call ou evento. Marque a frase quando ouvir; uma linha completa ganha.'],
    ['Como jogo com outras pessoas?', 'Abra “👥 Jogar junto”, crie uma sala e compartilhe o código de 6 letras ou o link, ou entre com o código de um amigo. O anfitrião escolhe um quadro compartilhado ou uma cartela para cada um, e a primeira linha ganha ao vivo para todo mundo. Os nomes precisam ser únicos na sala.'],
    ['Posso usar minhas próprias palavras?', 'Pode: escolha ✏️ Personalizado e cole pelo menos 24 frases, uma por linha ou separadas por vírgula, com uma casa livre opcional. Na sala, as palavras do anfitrião valem para todos.'],
    ['Temas e idiomas', 'O idioma do site e o da cartela podem ser diferentes: troque o do site em 🌐 e o da cartela ao escolher um tema. Na sala, o anfitrião define o idioma da cartela. Temas novos aparecem como blocos.'],
    ['Imprimir uma cartela', 'Toque em “Imprimir / PDF” para imprimir a cartela ou salvar em PDF.']],
    'Na página principal, a sala guarda seu apelido e as casas marcadas só enquanto ela existir; salas paradas são apagadas automaticamente após 24 horas.'],
  'pt-PT': [['🎯 Bingo de palavras da moda', '🎄 Calendário do Advento', '⚙️ Geral'], [
    ['Como jogo?', 'Escolhe um tema e deixa o cartão aberto numa reunião, chamada ou evento. Assinala a frase quando a ouvires; uma linha completa ganha.'],
    ['Como jogo com outras pessoas?', 'Abre “👥 Jogar com outros”, cria uma sala e partilha o código de 6 letras ou o link, ou entra com o código de um amigo. O anfitrião escolhe um quadro partilhado ou um cartão para cada um, e a primeira linha ganha em direto para todos. Os nomes têm de ser únicos na sala.'],
    ['Posso usar as minhas palavras?', 'Podes: escolhe ✏️ Personalizado e cola pelo menos 24 frases, uma por linha ou separadas por vírgulas, com uma casa livre opcional. Na sala, as palavras do anfitrião valem para todos.'],
    ['Temas e idiomas', 'O idioma do site e o do cartão podem ser diferentes: muda o do site em 🌐 e o do cartão ao escolher um tema. Na sala, o anfitrião define o idioma do cartão. Os temas novos aparecem como blocos.'],
    ['Imprimir um cartão', 'Toca em “Imprimir / PDF” para imprimir o cartão ou guardá-lo em PDF.']],
    'Na página principal, a sala guarda a tua alcunha e as casas assinaladas só enquanto existir; as salas inativas são apagadas automaticamente após 24 horas.'],
  ja: [['🎯 バズワードビンゴ', '🎄 アドベントカレンダー', '⚙️ 全般'], [
    ['遊び方は？', 'テーマを選び、会議や通話、イベント中にカードを開いておきます。言葉が聞こえたらチェック。1列そろえば勝ちです。'],
    ['みんなで遊ぶには？', '「👥 みんなで遊ぶ」でルームを作り、6文字のコードかリンクを共有します。友だちのコードで参加もできます。ホストが全員共通のボードか人ごとのカードを選び、最初に1列そろえた人がみんなにリアルタイムで表示されます。ルーム内で名前はかぶれません。'],
    ['自分の言葉も使えますか？', 'はい。✏️カスタムを選び、24個以上の言葉を1行ずつかカンマ区切りで貼り付けます。フリーマスは任意です。ルームではホストの言葉が全員に届きます。'],
    ['テーマと言語', 'サイトの言語とカードの言語は別々にできます。サイトの言語は🌐から、カードの言語はテーマ選びのときに変えられます。ルームのカード言語はホストが決めます。新しいテーマはタイルとして増えていきます。'],
    ['カードを印刷', '「印刷 / PDF」をタップすると、カードを印刷したりPDFで保存したりできます。']],
    'トップページのルームは、ルームがある間だけニックネームとチェックしたマスを保存します。使われていないルームは24時間後に自動で削除されます。'],
  ko: [['🎯 버즈워드 빙고', '🎄 어드벤트 캘린더', '⚙️ 일반'], [
    ['어떻게 하나요?', '테마를 고르고 회의, 통화, 행사 중에 카드를 열어 두세요. 해당 문구가 들리면 체크하고, 한 줄을 완성하면 이겨요.'],
    ['다른 사람과 같이 하려면?', '“👥 같이 하기”에서 방을 만들고 6글자 코드나 링크를 공유하세요. 친구의 코드로 참여할 수도 있어요. 방장이 모두 같은 판 또는 각자 카드를 정하고, 먼저 한 줄을 완성한 사람이 모두에게 실시간으로 보여요. 방 안에서 이름은 겹치면 안 돼요.'],
    ['내가 만든 단어도 쓸 수 있나요?', '네. ✏️ 직접 만들기를 고르고 문구를 24개 이상 한 줄에 하나씩 또는 쉼표로 구분해 붙여넣으세요. 프리 칸은 선택이에요. 방에서는 방장의 단어가 모두에게 적용돼요.'],
    ['테마와 언어', '사이트 언어와 카드 언어는 다르게 할 수 있어요. 사이트 언어는 🌐에서, 카드 언어는 테마를 고를 때 바꿔요. 방의 카드 언어는 방장이 정해요. 새 테마는 타일로 추가돼요.'],
    ['카드 인쇄', '“인쇄 / PDF”를 누르면 카드를 인쇄하거나 PDF로 저장할 수 있어요.']],
    '메인 페이지의 방은 방이 있는 동안에만 닉네임과 체크한 칸을 저장하고, 사용하지 않는 방은 24시간 뒤 자동으로 삭제돼요.'],
  hi: [['🎯 बज़वर्ड बिंगो', '🎄 एडवेंट कैलेंडर', '⚙️ सामान्य'], [
    ['कैसे खेलें?', 'कोई थीम चुनें और मीटिंग, कॉल या इवेंट के दौरान कार्ड खुला रखें। जब कोई वाक्यांश सुनाई दे तो उस पर टिक करें; पूरी लाइन भरने वाला जीतता है।'],
    ['दूसरों के साथ कैसे खेलें?', '“👥 साथ में खेलें” खोलें, रूम बनाएँ और 6 अक्षरों का कोड या लिंक साझा करें, या किसी दोस्त के कोड से जुड़ें। होस्ट एक साझा बोर्ड या सबके अपने कार्ड चुनता है, और पहली लाइन सबके लिए लाइव जीत बन जाती है। रूम में हर नाम अलग होना चाहिए।'],
    ['क्या मैं अपने शब्द इस्तेमाल कर सकता हूँ?', 'हाँ: ✏️ कस्टम चुनें और कम से कम 24 वाक्यांश चिपकाएँ, हर लाइन में एक या कॉमा से अलग, साथ में चाहें तो एक फ़्री खाना। रूम में होस्ट के शब्द सबके लिए लागू होते हैं।'],
    ['थीम और भाषाएँ', 'वेबसाइट की भाषा और कार्ड की भाषा अलग हो सकती हैं: वेबसाइट की भाषा 🌐 से बदलें और कार्ड की भाषा थीम चुनते समय। रूम में कार्ड की भाषा होस्ट तय करता है। नई थीम टाइल के रूप में दिखती हैं।'],
    ['कार्ड प्रिंट करें', '“प्रिंट / PDF” पर टैप करके अपना कार्ड प्रिंट करें या PDF में सहेजें।']],
    'मुख्य पेज पर रूम आपका उपनाम और टिक किए खाने सिर्फ़ तब तक रखता है जब तक रूम मौजूद है; बेकार पड़े रूम 24 घंटे बाद अपने-आप हट जाते हैं।'],
  fil: [['🎯 Buzzword Bingo', '🎄 Advent calendar', '⚙️ Pangkalahatan'], [
    ['Paano maglaro?', 'Pumili ng tema at iwanang bukas ang card habang may meeting, tawag o event. I-tick ang parirala kapag narinig mo; ang buong linya ang panalo.'],
    ['Paano maglaro kasama ang iba?', 'Buksan ang “👥 Maglaro nang sabay”, gumawa ng room at ibahagi ang 6-letrang code o link, o sumali gamit ang code ng kaibigan. Pipili ang host ng iisang board o kanya-kanyang card, at live na mananalo para sa lahat ang unang linya. Dapat kakaiba ang pangalan sa loob ng room.'],
    ['Puwede ba ang sarili kong mga salita?', 'Oo: piliin ang ✏️ Sariling gawa at i-paste ang hindi bababa sa 24 na parirala, isa bawat linya o pinaghihiwalay ng kuwit, kasama ang opsyonal na libreng square. Sa room, ang mga salita ng host ang gagamitin ng lahat.'],
    ['Mga tema at wika', 'Puwedeng magkaiba ang wika ng website at ng card: palitan ang wika ng website sa 🌐 at ang wika ng card kapag pumipili ng tema. Sa room, ang host ang magtatakda ng wika ng card. Lalabas bilang tiles ang mga bagong tema.'],
    ['Mag-print ng card', 'I-tap ang “Print / PDF” para i-print ang card o i-save bilang PDF.']],
    'Sa main page, itinatabi ng room ang nickname at mga na-tick na square mo habang may room lang; kusang binubura ang mga idle na room pagkalipas ng 24 oras.'],
  nl: [['🎯 Buzzword Bingo', '🎄 Adventskalender', '⚙️ Algemeen'], [
    ['Hoe speel ik?', 'Kies een thema en laat de kaart openstaan tijdens een vergadering, call of evenement. Vink een zin af als je hem hoort; een volle rij wint.'],
    ['Hoe speel ik met anderen?', 'Open “👥 Samen spelen”, maak een kamer en deel de code van 6 letters of de link, of doe mee met de code van een vriend. De host kiest één gedeeld bord of een eigen kaart voor iedereen, en de eerste rij wint live voor iedereen. Namen moeten uniek zijn in een kamer.'],
    ['Kan ik mijn eigen woorden gebruiken?', 'Ja: kies ✏️ Eigen en plak minstens 24 zinnen, één per regel of gescheiden door komma’s, plus eventueel een gratis vakje. In een kamer gaan de woorden van de host naar iedereen.'],
    ['Thema’s en talen', 'De taal van de site en die van de kaart mogen verschillen: wijzig de sitetaal via 🌐 en de kaarttaal bij het kiezen van een thema. In een kamer bepaalt de host de kaarttaal. Nieuwe thema’s verschijnen als tegels.'],
    ['Een kaart printen', 'Tik op “Printen / PDF” om je kaart af te drukken of als pdf op te slaan.']],
    'Op de hoofdpagina bewaart een kamer je bijnaam en afgevinkte vakjes alleen zolang de kamer bestaat; inactieve kamers worden na 24 uur automatisch verwijderd.'],
};
TXT['nl-BE'] = TXT.nl;
BINGO['nl-BE'] = BINGO.nl;
// Tunisian is written in Latin letters (Tounsi); its readers also read French, so the FAQ shows the French text.
TXT['ar-TN'] = TXT.fr; BINGO['ar-TN'] = BINGO.fr;
const getB = lang => BINGO[lang] || BINGO[String(lang).split('-')[0]] || BINGO.en;
const get = (lang = localStorage.getItem('bingoSiteLang') || document.documentElement.lang || 'en') =>
  TXT[lang] || TXT[String(lang).split('-')[0]] || TXT.en;
export const faqLabel = lang => '❓ ' + get(lang)[0];

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function openFaq(opts = {}) {
  const lang = localStorage.getItem('bingoSiteLang') || document.documentElement.lang || 'en';
  const [title, rep, items] = get(lang);
  const [heads, bingo, privExtra] = getB(lang);
  const first = opts.section === 'advent' ? 'advent' : 'bingo';
  const general = items.slice(6).map(([q, a], i) => i === 1 ? [q, a + ' ' + privExtra] : [q, a]);
  let el = document.getElementById('faqSheet');
  if (!el) {
    const css = document.createElement('style');
    css.textContent = `#faqSheet{position:fixed;inset:0;background:#0d1f3666;display:none;align-items:flex-end;justify-content:center;z-index:95}#faqSheet.show{display:flex}
#faqSheet .fq{width:min(520px,100%);max-height:88dvh;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;background:#fff;color:#132433;border-radius:22px 22px 0 0;padding:14px 20px max(20px,env(safe-area-inset-bottom));animation:fqUp .25s ease-out;text-align:start}
#faqSheet h2{margin:0 0 10px;font-size:20px;text-align:center}#faqSheet h3{margin:14px 0 2px;font-size:15px;font-weight:700;color:#4a6179}#faqSheet details{border-top:1px solid #e1e8ef;padding:10px 0}#faqSheet summary{cursor:pointer;font-weight:700;font-size:15px;list-style-position:inside}
#faqSheet details p{margin:8px 0 2px;font-size:14px;line-height:1.5;color:#33465a}#faqSheet .fq-row{display:flex;gap:8px;justify-content:center;margin-top:12px;border-top:1px solid #e1e8ef;padding-top:14px}
#faqSheet .fq-row button{padding:9px 14px;border-radius:12px;border:1px solid #c9d3de;background:#f3f6f9;font:inherit;font-size:14px;font-weight:600;color:#132433;cursor:pointer}
@keyframes fqUp{from{transform:translateY(100%)}}@media (prefers-reduced-motion:reduce){#faqSheet .fq{animation:none}}`;
    document.head.appendChild(css);
    el = document.createElement('div'); el.id = 'faqSheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
    document.body.appendChild(el);
    el.addEventListener('click', e => { if (e.target === el) el.classList.remove('show'); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') el.classList.remove('show'); });
  }
  el.dir = /^(ar|he|fa|ur)(?!-TN)/.test(lang) ? 'rtl' : 'ltr';
  const secs = { bingo: [heads[0], bingo], advent: [heads[1], items.slice(0, 6)], general: [heads[2], general] };
  const order = [first, ...['bingo', 'advent'].filter(k => k !== first), 'general'];
  const det = ([q, a], open) => `<details${open ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;
  el.innerHTML = `<div class="fq"><h2>❓ ${esc(title)}</h2>${order.map((k, n) => `<h3>${esc(secs[k][0])}</h3>${secs[k][1].map((it, i) => det(it, n === 0 && i === 0)).join('')}`).join('')}<div class="fq-row"><button type="button" class="rp">🐞 ${esc(rep)}</button><button type="button" class="x">✕</button></div></div>`;
  el.querySelector('.x').onclick = () => el.classList.remove('show');
  el.querySelector('.rp').onclick = () => { el.classList.remove('show'); openReport({ where: location.pathname + ' faq' }); };
  el.classList.add('show');
}
