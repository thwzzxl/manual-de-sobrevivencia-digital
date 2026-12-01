/* Manual de Sobrevivência Digital: demonstrações fictícias, sem coleta de dados. */
(() => {
  'use strict';
  const $=(s,root=document)=>root.querySelector(s);
  const $$=(s,root=document)=>[...root.querySelectorAll(s)];
  const scenes=$$('[data-scene]');
  let current=0,presenting=false,wasFullscreen=false,requestedFullscreenExit=false,noticeTimer;
  const clues={
    sender:['Remetente desconhecido','Um nome conhecido ou uma foto de perfil não confirmam a identidade. Procure o serviço por um contato que você já conhece.'],
    urgency:['Pressão para agir rápido','Prazos muito curtos tentam impedir a verificação. Pare e confira a origem antes de fazer qualquer coisa.'],
    data:['Pedido de senha e código','Não envie senhas ou códigos de acesso. Esses dados podem permitir que outra pessoa entre na sua conta.'],
    link:['Endereço suspeito','O endereço é fictício. Em uma mensagem real, confira a origem sem seguir o link: abra o aplicativo ou site oficial por conta própria.']
  };
  const traces={
    posts:['Publicação','Publicações','Fotos, legendas, horários e localização podem revelar informações sobre você e outras pessoas.','Antes de publicar, confira o público e peça autorização a quem aparece.'],
    search:['Pesquisa','Histórico de pesquisa','Dependendo do serviço e das configurações, buscas podem ficar no histórico e ser associadas à conta ou ao dispositivo.','Revise o histórico e as opções de privacidade do serviço.'],
    likes:['Curtida','Interesses e interações','Curtidas podem ser registradas e usadas pela plataforma para selecionar conteúdos ou recomendações.','Observe como o feed influencia o que você vê. Números não definem seu valor.'],
    shares:['Compartilhamento','Circulação de informações','Repassar uma publicação amplia seu alcance. Ela pode chegar a pessoas que não conhecem a fonte original.','Confira autoria, data e contexto antes de compartilhar.'],
    permissions:['Permissão','Acesso a dados','Um aplicativo pode receber acesso à localização, à câmera ou aos contatos quando você autoriza essas permissões.','Leia a finalidade e permita apenas o acesso necessário.']
  };
  const checks={
    author:'Autoria: descubra quem publicou e se essa pessoa ou organização pode confirmar a informação.',
    date:'Data: uma publicação antiga pode ser compartilhada como se fosse atual.',
    source:'Fonte: procure o comunicado no canal original. Um logotipo ou uma captura de tela não bastam.',
    context:'Contexto: leia além do título e confira a que situação, local e período a informação se refere.'
  };
  const responses={
    support:['Apoiar a pessoa','Escute sem culpar quem foi exposto. Ofereça apoio e procure a escola ou uma pessoa de confiança.'],
    stop:['Não ampliar a exposição','Não repasse a foto ou os comentários. Peça que a circulação pare e respeite a vontade de quem aparece.'],
    report:['Usar as ferramentas da plataforma','Bloqueio e denúncia podem ajudar a interromper o contato. Em situações de cyberbullying, busque também apoio da escola ou de alguém de confiança.']
  };
  const layers={
    password:['Senhas longas e diferentes','Use uma senha diferente em cada conta. Um gerenciador confiável pode ajudar a criar e guardar as senhas.','Nunca compartilhe senhas ou códigos de acesso.'],
    twofactor:['Autenticação em dois fatores','Além da senha, o serviço pede outra forma de verificação. Isso dificulta o acesso de quem obteve apenas a senha.','Ative o recurso nas configurações e proteja os códigos.'],
    recovery:['Recuperação de conta','Mantenha os meios de recuperação atualizados. Eles ajudam a recuperar o acesso se você esquecer a senha ou perder um dispositivo.','Guarde códigos de recuperação em local seguro e não os compartilhe.']
  };
  const notes={
    introducao:['Educação digital',['A internet faz parte das relações sociais: é usada para estudar, conversar, trabalhar e participar de debates. Educação digital envolve compreender esse ambiente e agir com segurança e responsabilidade.','O trabalho reúne privacidade, segurança, redes sociais, convivência, saúde e direitos. Essas dimensões se relacionam e não dependem apenas de soluções técnicas.']],
    riscos:['Exemplos de riscos',['Golpes podem usar falsas promoções, cobranças ou alguém fingindo ser conhecido. Confirme a identidade por outro canal antes de confiar em pedidos urgentes.','Dados como endereço, telefone, documentos e rotina podem ser combinados. Uma publicação aparentemente pequena pode revelar mais quando vista junto de outras.','Desinformação inclui conteúdos falsos ou fora de contexto. Cyberbullying envolve agressões e exposição repetidas: não incentive, apoie a pessoa e busque ajuda.']],
    golpes:['Golpes e phishing',['Phishing é uma tentativa de enganar alguém para obter informações, como senhas e dados bancários. Pode usar mensagens, e-mails ou páginas falsas que imitam serviços conhecidos.','Promessas de prêmios, preços improváveis, pedidos de pagamento e ameaças de bloqueio podem fazer parte de um golpe. A aparência da mensagem não confirma sua autenticidade.','Os links e as pessoas desta demonstração são fictícios. Não há envio de informações nem acesso aos endereços exibidos.']],
    privacidade:['Privacidade e exposição',['Configurar o público das publicações ajuda a limitar quem pode ver o conteúdo. Isso não impede que alguém faça uma cópia ou compartilhe fora do grupo escolhido.','Evite expor endereço, telefone, documentos, localização em tempo real e horários da rotina. Pense também na privacidade das outras pessoas antes de publicar fotos, vídeos ou conversas.','Permissões são acessos concedidos a um aplicativo. Revise câmera, contatos e localização nas configurações e considere se são necessários à função desejada.']],
    pegada:['Pegada digital',['A pegada digital pode incluir registros deixados intencionalmente, como publicações, e registros ligados ao uso de serviços, como pesquisas e interações. O que é registrado depende do serviço e de suas configurações.','Apagar uma postagem não garante que todas as cópias desapareçam. Revise suas escolhas de privacidade e o conteúdo que deixa público.']],
    desinformacao:['Compartilhamento responsável',['Curtidas e muitas mensagens repetindo a mesma informação não comprovam que ela seja verdadeira. Busque a publicação original, confira a data e leia o contexto.','Se você compartilhou uma informação falsa, envie uma correção para o mesmo público, acompanhada de uma fonte confiável. Evite continuar repassando o boato.','Os dois exemplos da tela são inventados. Mesmo um comunicado com aparência organizada precisa ser confirmado no canal original.']],
    convivencia:['Respeito e consentimento',['Respeite opiniões diferentes e pense antes de comentar. Discordar de uma ideia não justifica atacar ou expor a pessoa.','Peça autorização antes de compartilhar fotos, vídeos ou conversas. Se alguém pede para interromper uma exposição, escute e ajude a reduzir a circulação.','Em situações de cyberbullying, não reproduza as mensagens para outras pessoas. Procure a escola ou uma pessoa de confiança e utilize as ferramentas de bloqueio e denúncia da plataforma.']],
    contas:['Proteção e recuperação de contas',['Senhas longas e exclusivas reduzem o risco de que o vazamento de uma credencial afete várias contas. Um gerenciador confiável pode ajudar a organizar essas informações.','A autenticação em dois fatores acrescenta uma verificação, mas não dispensa os outros cuidados. Não compartilhe códigos recebidos nem códigos de recuperação.','Confira se os meios de recuperação estão atualizados e siga as orientações oficiais do serviço. Nunca informe senhas reais durante uma atividade escolar.']],
    protecao:['Se suspeitar de uma invasão',['Use um canal oficial para revisar os acessos à conta e comunicar a suspeita ao serviço. Confira sessões, dispositivos conectados e permissões que você não reconhece.','Se precisar trocar uma senha, faça isso pelo aplicativo ou site oficial e escolha uma senha exclusiva. Procure apoio de alguém de confiança se não souber como proceder.','Mantenha o sistema, o navegador e os aplicativos atualizados. Evite instalar arquivos enviados por contatos desconhecidos.']],
    saude:['Saúde digital e contexto',['Os cinco hábitos do trabalho são: fazer pausas, respeitar o descanso, cuidar da postura e da iluminação, reservar momentos fora das telas e proteger o sono.','Observe o contexto e as necessidades da sua rotina. Não há um único limite de tempo de tela que sirva para todas as pessoas ou situações, e este material não faz diagnósticos.','As redes exibem recortes selecionados da vida. Evite comparar toda a sua experiência com imagens editadas ou selecionadas; curtidas não definem seu valor pessoal.']],
    direitos:['Direitos e legislação',['O Marco Civil da Internet estabelece princípios, garantias, direitos e deveres para o uso da internet no Brasil. A LGPD disciplina o tratamento de dados pessoais e protege direitos fundamentais ligados à privacidade e à liberdade.','Imagem, dignidade e direitos autorais também são tratados por outras normas. As duas leis destacadas não esgotam os assuntos do trabalho.'],[['Marco Civil da Internet — texto oficial','https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm'],['LGPD — texto oficial','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm']]],
    autoria:['Imagem, autoria e responsabilidade',['Peça autorização antes de publicar imagens de outras pessoas e considere pedidos para interromper a exposição. Um perfil privado também exige respeito ao consentimento.','Ao usar uma imagem, texto ou outro conteúdo em um trabalho, identifique a fonte e confira a licença ou a autorização. Citar o autor não substitui automaticamente uma permissão quando ela é necessária.']],
    creditos:['Créditos',['Manual de Sobrevivência Digital. Trabalho escolar de Sociologia e Educação Digital.','Textos e demonstrações educativas sobre privacidade, segurança, redes sociais, convivência, saúde e direitos. Todas as pessoas e interfaces dos exemplos são fictícias.','Fontes Manrope e Space Grotesk, sob a SIL Open Font License. Licenças incluídas no arquivo de estilos. As demonstrações não alteram configurações reais nem coletam informações.']]
  };
  function changed(el){el.classList.remove('changed');requestAnimationFrame(()=>el.classList.add('changed'));}
  function select(attr,key){$$(`[${attr}]`).forEach(b=>b.setAttribute('aria-pressed',String(b.getAttribute(attr)===key)));}
  function showClue(key){if(!clues[key])return;select('data-clue',key);$('#clue-title').textContent=clues[key][0];$('#clue-text').textContent=clues[key][1];changed($('#clue-output'));}
  function showTrace(key){if(!traces[key])return;select('data-trace',key);const data=traces[key];$('#trace-activity').textContent=data[0];$('#trace-title').textContent=data[1];$('#trace-text').textContent=data[2];$('#trace-care').textContent=data[3];changed($('#trace-output'));}
  function verify(key){if(!checks[key])return;select('data-verify',key);$('#verify-output').textContent=checks[key];changed($('#verify-output'));}
  function response(key){if(!responses[key])return;select('data-response',key);const box=$('#response-output');$('h3',box).textContent=responses[key][0];$('p',box).textContent=responses[key][1];changed(box);}
  function layer(key){if(!layers[key])return;select('data-layer',key);$('#layer-title').textContent=layers[key][0];$('#layer-text').textContent=layers[key][1];$('#layer-care').textContent=layers[key][2];const route=key==='recovery'?['Perda de acesso','Recuperação','Conta']:key==='twofactor'?['Senha','Segundo fator','Acesso']:['Senha','Verificação','Acesso'];$('#route-start').textContent=route[0];$('#route-step').textContent=route[1];$('#route-end').textContent=route[2];changed($('#layer-output'));}
  function privacy(){
    const restricted=$('#private-profile').checked,location=$('#live-location').checked,permission=$('#app-location').checked;
    $('#preview-audience').textContent=restricted?'Publicação visível apenas para amigos':'Publicação visível para todos';
    $('#preview-location').textContent=location?'Localização: Praça Exemplo, agora':'Localização não aparece na publicação';
    $('#preview-location').classList.toggle('hidden-data',!location);
    $('#preview-permission').textContent=permission?'Aplicativo: acesso à localização permitido':'Aplicativo: acesso à localização negado';
    $('#preview-permission').classList.toggle('hidden-data',!permission);changed($('.privacy-preview'));
  }
  function showNote(key){
    const data=notes[key];if(!data)return;$('#note-title').textContent=data[0];const box=$('#note-content');box.replaceChildren();
    data[1].forEach(text=>{const p=document.createElement('p');p.textContent=text;box.append(p);});
    (data[2]||[]).forEach(([label,url])=>{const a=document.createElement('a');a.textContent=label;a.href=url;a.target='_blank';a.rel='noopener noreferrer';box.append(a);});
    $('#note-dialog').showModal();
  }
  function announce(text){clearTimeout(noticeTimer);$('#notice').textContent=text;$('#notice').hidden=false;noticeTimer=setTimeout(()=>$('#notice').hidden=true,5500);}
  function updateControls(){
    $('#scene-label').textContent=scenes[current].dataset.title;$('#scene-count').textContent=`${current+1} / ${scenes.length}`;
    $('#scene-progress').style.width=`${(current+1)/scenes.length*100}%`;
    $('[data-action="previous"]').disabled=current===0;$('[data-action="next"]').disabled=current===scenes.length-1;
  }
  function go(index){
    current=Math.max(0,Math.min(scenes.length-1,index));scenes.forEach((el,i)=>el.classList.toggle('active',i===current));updateControls();
    scenes[current].scrollTop=0;const heading=$('h1,h2',scenes[current]);heading?.focus({preventScroll:true});
  }
  function nearestScene(){let best=0,distance=Infinity;scenes.forEach((el,i)=>{const d=Math.abs(el.getBoundingClientRect().top-78);if(d<distance){best=i;distance=d;}});return best;}
  async function fullscreen(){
    try{if(document.fullscreenElement){requestedFullscreenExit=true;await document.exitFullscreen();}else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();else throw Error('unsupported');}
    catch{requestedFullscreenExit=false;announce('Tela cheia indisponível neste navegador. Você pode continuar apresentando nesta janela.');}
  }
  function present(){if(presenting)return;current=nearestScene();presenting=true;document.body.classList.add('presenting');$('.presentation-controls').hidden=false;go(current);fullscreen();}
  async function exit(){
    if(!presenting)return;presenting=false;$$('dialog[open]').forEach(dialog=>dialog.close());document.body.classList.remove('presenting');$('.presentation-controls').hidden=true;scenes.forEach(el=>el.classList.remove('active'));
    scenes[current].scrollIntoView({behavior:'instant',block:'start'});$('h1,h2',scenes[current])?.focus({preventScroll:true});
    if(document.fullscreenElement){try{await document.exitFullscreen();}catch{}}updateReading();
  }
  function chat(){const next=$('[data-message][hidden]');if(next){next.hidden=false;changed(next);}if(!$('[data-message][hidden]')){$('[data-action="chat"]').textContent='Recomeçar conversa';$('[data-action="chat"]').dataset.action='reset-chat';}}
  function resetChat(){$$('[data-message]').forEach(el=>el.hidden=true);const b=$('[data-action="reset-chat"]');b.textContent='Mostrar próxima mensagem';b.dataset.action='chat';}
  function notifications(){const button=$('[data-action="notifications"]'),muted=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(muted));button.textContent=muted?'Reativar demonstração':'Silenciar demonstração';$('#notification-state').textContent=muted?'Silenciadas':'Ativas';$('#notification-stack').classList.toggle('silenced',muted);}
  const actions={present,exit,fullscreen,index:()=>$('#index-dialog').showModal(),previous:()=>go(current-1),next:()=>go(current+1),chat,'reset-chat':resetChat,notifications};
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');if(button&&!button.disabled){
      if(button.dataset.action)actions[button.dataset.action]?.();else if(button.dataset.note)showNote(button.dataset.note);else if(button.dataset.close)document.getElementById(button.dataset.close)?.close();else if(button.dataset.clue)showClue(button.dataset.clue);else if(button.dataset.trace)showTrace(button.dataset.trace);else if(button.dataset.verify)verify(button.dataset.verify);else if(button.dataset.response)response(button.dataset.response);else if(button.dataset.layer)layer(button.dataset.layer);return;
    }
    const anchor=event.target.closest('a[href^="#"]');if(!anchor)return;const target=document.getElementById(anchor.getAttribute('href').slice(1));if(!target)return;
    if(presenting){const index=scenes.indexOf(target);if(index>=0){event.preventDefault();$('#index-dialog').close();go(index);}}else if($('#index-dialog').open)$('#index-dialog').close();
  });
  document.addEventListener('change',event=>{if(['private-profile','live-location','app-location'].includes(event.target.id))privacy();});
  document.addEventListener('keydown',event=>{
    if(!presenting||$$('dialog[open]').length)return;if(event.key==='Escape'){event.preventDefault();exit();return;}
    if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target.closest('input,select,textarea,[contenteditable="true"]'))return;
    if(event.key==='ArrowRight'){event.preventDefault();go(current+1);}else if(event.key==='ArrowLeft'){event.preventDefault();go(current-1);}else if(event.key===' '&&!event.target.closest('button,a,summary')){event.preventDefault();go(current+1);}
  });
  document.addEventListener('fullscreenchange',()=>{const full=!!document.fullscreenElement;if(wasFullscreen&&!full&&presenting&&!requestedFullscreenExit)exit();if(!full)requestedFullscreenExit=false;wasFullscreen=full;});
  let scheduled=false;
  function updateReading(){const max=document.documentElement.scrollHeight-innerHeight;$('#reading-progress').style.width=`${max>0?Math.max(0,Math.min(100,scrollY/max*100)):0}%`;scheduled=false;}
  addEventListener('scroll',()=>{if(!presenting&&!scheduled){scheduled=true;requestAnimationFrame(updateReading);}},{passive:true});addEventListener('resize',updateReading);updateReading();
})();
